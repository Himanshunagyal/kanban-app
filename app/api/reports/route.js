import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import Task from '@/lib/models/Task';
import Team from '@/lib/models/Team';
import User from '@/lib/models/User';
import { verifyToken } from '@/lib/auth-middleware';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Helper function to aggregate project data
async function aggregateProjectData() {
  const projects = await Project.find()
    .populate('team', 'name')
    .populate('manager', 'name email')
    .populate('members', 'name email')
    .lean();

  const projectStats = {
    total: projects.length,
    byStatus: {
      todo: projects.filter(p => p.status === 'todo').length,
      'in-progress': projects.filter(p => p.status === 'in-progress').length,
      completed: projects.filter(p => p.status === 'completed').length,
      overdue: projects.filter(p => p.status === 'overdue').length,
    },
    overdueProjects: projects.filter(p => 
      p.deadline && new Date(p.deadline) < new Date() && p.status !== 'completed'
    ),
    upcomingDeadlines: projects
      .filter(p => p.deadline && new Date(p.deadline) > new Date())
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
      .slice(0, 5),
  };

  return { projects, projectStats };
}

// Helper function to aggregate task data
async function aggregateTaskData() {
  const tasks = await Task.find()
    .populate('project', 'name')
    .populate('assignedTo', 'name email')
    .lean();

  const taskStats = {
    total: tasks.length,
    byStatus: {
      todo: tasks.filter(t => t.status === 'todo').length,
      'in-progress': tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
    },
    completionRate: tasks.length > 0 
      ? ((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100).toFixed(2)
      : 0,
  };

  return { tasks, taskStats };
}

// Helper function to aggregate team data
async function aggregateTeamData() {
  const teams = await Team.find()
    .populate('members', 'name email role')
    .lean();

  const teamStats = {
    total: teams.length,
    totalMembers: teams.reduce((sum, team) => sum + (team.members?.length || 0), 0),
    avgTeamSize: teams.length > 0 
      ? (teams.reduce((sum, team) => sum + (team.members?.length || 0), 0) / teams.length).toFixed(2)
      : 0,
  };

  return { teams, teamStats };
}

// Helper function to aggregate user data
async function aggregateUserData() {
  const users = await User.find().select('-password').lean();
  
  // Get task assignments per user
  const tasks = await Task.find().populate('assignedTo', 'name email').lean();
  
  const userContributions = users.map(user => {
    const userTasks = tasks.filter(t => t.assignedTo?._id?.toString() === user._id.toString());
    const completedTasks = userTasks.filter(t => t.status === 'completed');
    
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      assignedTasks: userTasks.length,
      completedTasks: completedTasks.length,
      completionRate: userTasks.length > 0 
        ? ((completedTasks.length / userTasks.length) * 100).toFixed(2)
        : 0,
    };
  });

  // Sort by completion rate
  userContributions.sort((a, b) => b.completionRate - a.completionRate);

  const userStats = {
    total: users.length,
    byRole: {
      admin: users.filter(u => u.role === 'admin').length,
      manager: users.filter(u => u.role === 'manager').length,
      member: users.filter(u => u.role === 'member').length,
    },
    topContributors: userContributions.slice(0, 5),
  };

  return { users, userStats, userContributions };
}

// Generate AI insights using Claude
async function generateAIInsights(aggregatedData) {
  const prompt = `You are an expert project management analyst. Analyze the following project management data and provide actionable insights, recommendations, and observations.

DATA SUMMARY:
${JSON.stringify(aggregatedData, null, 2)}

Please provide a comprehensive analysis in the following JSON format:
{
  "executiveSummary": "A brief 2-3 sentence overview of the current state",
  "keyInsights": [
    "Insight 1",
    "Insight 2",
    "Insight 3"
  ],
  "projectHealthAnalysis": {
    "overall": "Overall health assessment (Excellent/Good/Fair/Poor)",
    "concerns": ["Specific concern 1", "Specific concern 2"],
    "strengths": ["Strength 1", "Strength 2"]
  },
  "teamPerformance": {
    "overall": "Team performance assessment",
    "observations": ["Observation 1", "Observation 2"]
  },
  "recommendations": [
    {
      "priority": "High/Medium/Low",
      "category": "Projects/Teams/Resources/Process",
      "recommendation": "Specific actionable recommendation",
      "impact": "Expected impact of implementing this"
    }
  ],
  "risksAndAlerts": [
    {
      "severity": "High/Medium/Low",
      "issue": "Description of the risk or alert",
      "action": "Suggested action to mitigate"
    }
  ],
  "trends": {
    "positive": ["Positive trend 1", "Positive trend 2"],
    "negative": ["Negative trend 1", "Negative trend 2"]
  },
  "nextSteps": [
    "Immediate action 1",
    "Immediate action 2",
    "Immediate action 3"
  ]
}

Focus on:
1. Project completion rates and bottlenecks
2. Team workload distribution
3. Resource allocation efficiency
4. Deadline adherence
5. Individual contributor performance patterns
6. Risk identification (overdue projects, overloaded team members)
7. Opportunities for improvement

Provide specific, data-driven insights based on the numbers provided.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText = message.content[0].text;
    
    // Extract JSON from the response (Claude might wrap it in markdown)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('Could not parse AI response');
  } catch (error) {
    console.error('Error generating AI insights:', error);
    // Return a fallback structure if AI fails
    return {
      executiveSummary: 'Unable to generate AI insights at this time.',
      keyInsights: ['Data collected successfully', 'Manual review recommended'],
      projectHealthAnalysis: {
        overall: 'Unknown',
        concerns: [],
        strengths: [],
      },
      teamPerformance: {
        overall: 'Data available for manual review',
        observations: [],
      },
      recommendations: [],
      risksAndAlerts: [],
      trends: {
        positive: [],
        negative: [],
      },
      nextSteps: ['Review raw data', 'Consult with team leads'],
    };
  }
}

// GET - Generate comprehensive reports
export async function GET(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();

    // Aggregate all data
    const { projects, projectStats } = await aggregateProjectData();
    const { tasks, taskStats } = await aggregateTaskData();
    const { teams, teamStats } = await aggregateTeamData();
    const { users, userStats, userContributions } = await aggregateUserData();

    // Prepare data for AI analysis
    const aggregatedData = {
      overview: {
        totalProjects: projectStats.total,
        totalTasks: taskStats.total,
        totalTeams: teamStats.total,
        totalUsers: userStats.total,
      },
      projectMetrics: projectStats,
      taskMetrics: taskStats,
      teamMetrics: teamStats,
      userMetrics: userStats,
      detailedData: {
        overdueProjects: projectStats.overdueProjects.map(p => ({
          name: p.name,
          deadline: p.deadline,
          status: p.status,
          manager: p.manager?.name,
        })),
        upcomingDeadlines: projectStats.upcomingDeadlines.map(p => ({
          name: p.name,
          deadline: p.deadline,
          status: p.status,
        })),
        topContributors: userStats.topContributors,
      },
    };

    // Generate AI insights
    const aiInsights = await generateAIInsights(aggregatedData);

    // Compile final report
    const report = {
      generatedAt: new Date().toISOString(),
      data: aggregatedData,
      insights: aiInsights,
      rawData: {
        projects: projects.slice(0, 10), // Limit for performance
        tasks: tasks.slice(0, 20),
        teams,
        userContributions,
      },
    };

    return NextResponse.json(report);
  } catch (error) {
    console.error('Error generating report:', error);
    return NextResponse.json(
      { error: 'Failed to generate report', details: error.message },
      { status: 500 }
    );
  }
}