// 'use client';

// import { useState, useEffect } from 'react';
// import { 
//   TrendingUp, 
//   TrendingDown, 
//   AlertTriangle, 
//   CheckCircle, 
//   Users, 
//   Briefcase, 
//   Target,
//   Calendar,
//   Award,
//   Activity
// } from 'lucide-react';

// export default function ReportsPage() {
//   const [report, setReport] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchReport();
//   }, []);

//   const fetchReport = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem('token');
//       const response = await fetch('/api/reports', {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch report');
//       }

//       const data = await response.json();
//       setReport(data);
//       setError(null);
//     } catch (err) {
//       setError(err.message);
//       console.error('Error fetching report:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-8">
//         <div className="flex items-center justify-center min-h-[400px]">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//             <p className="text-gray-600">Generating comprehensive report with AI insights...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-8">
//         <div className="bg-red-50 border border-red-200 rounded-lg p-6">
//           <div className="flex items-center gap-3 mb-2">
//             <AlertTriangle className="text-red-600" size={24} />
//             <h3 className="text-lg font-semibold text-red-900">Error Loading Report</h3>
//           </div>
//           <p className="text-red-700">{error}</p>
//           <button
//             onClick={fetchReport}
//             className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!report) return null;

//   const { data, insights } = report;

//   return (
//     <div className="p-8 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="mb-8">
//         <div className="flex items-center justify-between mb-2">
//           <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
//           <button
//             onClick={fetchReport}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
//           >
//             <Activity size={18} />
//             Refresh Report
//           </button>
//         </div>
//         <p className="text-gray-600">
//           Generated on {new Date(report.generatedAt).toLocaleString()}
//         </p>
//       </div>

//       {/* Executive Summary */}
//       <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6 mb-8">
//         <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
//           <Target size={24} />
//           Executive Summary
//         </h2>
//         <p className="text-lg leading-relaxed">{insights.executiveSummary}</p>
//       </div>

//       {/* Key Metrics Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         <MetricCard
//           title="Total Projects"
//           value={data.overview.totalProjects}
//           icon={<Briefcase />}
//           color="blue"
//         />
//         <MetricCard
//           title="Total Tasks"
//           value={data.overview.totalTasks}
//           icon={<Target />}
//           color="green"
//         />
//         <MetricCard
//           title="Total Teams"
//           value={data.overview.totalTeams}
//           icon={<Users />}
//           color="purple"
//         />
//         <MetricCard
//           title="Team Members"
//           value={data.overview.totalUsers}
//           icon={<Users />}
//           color="orange"
//         />
//       </div>

//       {/* Project Health Analysis */}
//       <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//         <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//           <Activity size={24} className="text-blue-600" />
//           Project Health Analysis
//         </h2>
//         <div className="mb-4">
//           <div className="flex items-center gap-3 mb-2">
//             <span className="text-gray-700 font-medium">Overall Health:</span>
//             <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getHealthColor(insights.projectHealthAnalysis.overall)}`}>
//               {insights.projectHealthAnalysis.overall}
//             </span>
//           </div>
//         </div>
        
//         <div className="grid md:grid-cols-2 gap-6">
//           <div>
//             <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
//               <CheckCircle size={18} className="text-green-600" />
//               Strengths
//             </h3>
//             <ul className="space-y-2">
//               {insights.projectHealthAnalysis.strengths.map((strength, idx) => (
//                 <li key={idx} className="text-gray-700 pl-4 border-l-2 border-green-500">
//                   {strength}
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div>
//             <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
//               <AlertTriangle size={18} className="text-yellow-600" />
//               Concerns
//             </h3>
//             <ul className="space-y-2">
//               {insights.projectHealthAnalysis.concerns.map((concern, idx) => (
//                 <li key={idx} className="text-gray-700 pl-4 border-l-2 border-yellow-500">
//                   {concern}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* Project Status Distribution */}
//       <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//         <h2 className="text-xl font-semibold mb-4">Project Status Distribution</h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <StatusCard label="To Do" count={data.projectMetrics.byStatus.todo} color="gray" />
//           <StatusCard label="In Progress" count={data.projectMetrics.byStatus['in-progress']} color="blue" />
//           <StatusCard label="Completed" count={data.projectMetrics.byStatus.completed} color="green" />
//           <StatusCard label="Overdue" count={data.projectMetrics.byStatus.overdue} color="red" />
//         </div>
//       </div>

//       {/* Key Insights */}
//       <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//         <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//           <TrendingUp size={24} className="text-green-600" />
//           Key Insights
//         </h2>
//         <div className="space-y-3">
//           {insights.keyInsights.map((insight, idx) => (
//             <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
//               <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
//                 {idx + 1}
//               </div>
//               <p className="text-gray-800">{insight}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Recommendations */}
//       <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//         <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//           <Target size={24} className="text-purple-600" />
//           Recommendations
//         </h2>
//         <div className="space-y-4">
//           {insights.recommendations.map((rec, idx) => (
//             <div key={idx} className="border-l-4 border-purple-500 pl-4 py-2">
//               <div className="flex items-center gap-2 mb-2">
//                 <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(rec.priority)}`}>
//                   {rec.priority} Priority
//                 </span>
//                 <span className="text-sm text-gray-600">• {rec.category}</span>
//               </div>
//               <p className="font-medium text-gray-900 mb-1">{rec.recommendation}</p>
//               <p className="text-sm text-gray-600">Impact: {rec.impact}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Risks and Alerts */}
//       {insights.risksAndAlerts.length > 0 && (
//         <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//           <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//             <AlertTriangle size={24} className="text-red-600" />
//             Risks & Alerts
//           </h2>
//           <div className="space-y-4">
//             {insights.risksAndAlerts.map((risk, idx) => (
//               <div key={idx} className={`border-l-4 ${getSeverityBorderColor(risk.severity)} pl-4 py-2`}>
//                 <div className="flex items-center gap-2 mb-2">
//                   <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(risk.severity)}`}>
//                     {risk.severity} Severity
//                   </span>
//                 </div>
//                 <p className="font-medium text-gray-900 mb-1">{risk.issue}</p>
//                 <p className="text-sm text-gray-600">Action: {risk.action}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Top Contributors */}
//       <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//         <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//           <Award size={24} className="text-yellow-600" />
//           Top Contributors
//         </h2>
//         <div className="space-y-3">
//           {data.userMetrics.topContributors.map((user, idx) => (
//             <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white flex items-center justify-center font-bold">
//                   #{idx + 1}
//                 </div>
//                 <div>
//                   <p className="font-medium text-gray-900">{user.name}</p>
//                   <p className="text-sm text-gray-600">{user.role}</p>
//                 </div>
//               </div>
//               <div className="text-right">
//                 <p className="font-semibold text-gray-900">{user.completionRate}%</p>
//                 <p className="text-sm text-gray-600">{user.completedTasks}/{user.assignedTasks} tasks</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Trends */}
//       <div className="grid md:grid-cols-2 gap-6 mb-8">
//         <div className="bg-white rounded-xl shadow-md p-6">
//           <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-green-700">
//             <TrendingUp size={20} />
//             Positive Trends
//           </h3>
//           <ul className="space-y-2">
//             {insights.trends.positive.map((trend, idx) => (
//               <li key={idx} className="flex items-start gap-2 text-gray-700">
//                 <CheckCircle size={18} className="text-green-600 flex-shrink-0 mt-1" />
//                 <span>{trend}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-6">
//           <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-red-700">
//             <TrendingDown size={20} />
//             Areas for Improvement
//           </h3>
//           <ul className="space-y-2">
//             {insights.trends.negative.map((trend, idx) => (
//               <li key={idx} className="flex items-start gap-2 text-gray-700">
//                 <AlertTriangle size={18} className="text-red-600 flex-shrink-0 mt-1" />
//                 <span>{trend}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>

//       {/* Next Steps */}
//       <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl p-6">
//         <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//           <Calendar size={24} />
//           Immediate Next Steps
//         </h2>
//         <ol className="space-y-2">
//           {insights.nextSteps.map((step, idx) => (
//             <li key={idx} className="flex items-start gap-3">
//               <span className="font-bold">{idx + 1}.</span>
//               <span>{step}</span>
//             </li>
//           ))}
//         </ol>
//       </div>
//     </div>
//   );
// }

// // Helper Components
// function MetricCard({ title, value, icon, color }) {
//   const colorClasses = {
//     blue: 'bg-blue-100 text-blue-600',
//     green: 'bg-green-100 text-green-600',
//     purple: 'bg-purple-100 text-purple-600',
//     orange: 'bg-orange-100 text-orange-600',
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-md p-6">
//       <div className={`w-12 h-12 rounded-lg ${colorClasses[color]} flex items-center justify-center mb-3`}>
//         {icon}
//       </div>
//       <h3 className="text-gray-600 text-sm mb-1">{title}</h3>
//       <p className="text-3xl font-bold text-gray-900">{value}</p>
//     </div>
//   );
// }

// function StatusCard({ label, count, color }) {
//   const colorClasses = {
//     gray: 'bg-gray-100 text-gray-800 border-gray-300',
//     blue: 'bg-blue-100 text-blue-800 border-blue-300',
//     green: 'bg-green-100 text-green-800 border-green-300',
//     red: 'bg-red-100 text-red-800 border-red-300',
//   };

//   return (
//     <div className={`rounded-lg p-4 border-2 ${colorClasses[color]}`}>
//       <p className="text-sm font-medium mb-1">{label}</p>
//       <p className="text-2xl font-bold">{count}</p>
//     </div>
//   );
// }

// // Helper Functions
// function getHealthColor(health) {
//   const colors = {
//     Excellent: 'bg-green-100 text-green-800',
//     Good: 'bg-blue-100 text-blue-800',
//     Fair: 'bg-yellow-100 text-yellow-800',
//     Poor: 'bg-red-100 text-red-800',
//   };
//   return colors[health] || 'bg-gray-100 text-gray-800';
// }

// function getPriorityColor(priority) {
//   const colors = {
//     High: 'bg-red-100 text-red-800',
//     Medium: 'bg-yellow-100 text-yellow-800',
//     Low: 'bg-green-100 text-green-800',
//   };
//   return colors[priority] || 'bg-gray-100 text-gray-800';
// }

// function getSeverityColor(severity) {
//   const colors = {
//     High: 'bg-red-100 text-red-800',
//     Medium: 'bg-yellow-100 text-yellow-800',
//     Low: 'bg-blue-100 text-blue-800',
//   };
//   return colors[severity] || 'bg-gray-100 text-gray-800';
// }

// function getSeverityBorderColor(severity) {
//   const colors = {
//     High: 'border-red-500',
//     Medium: 'border-yellow-500',
//     Low: 'border-blue-500',
//   };
//   return colors[severity] || 'border-gray-500';
// }



'use client';

import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Users, 
  Briefcase, 
  Target,
  Calendar,
  Award,
  Activity
} from 'lucide-react';

export default function ReportsPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('/api/reports', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch report');
      }

      const data = await response.json();
      setReport(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching report:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-sm sm:text-base text-gray-600">Generating comprehensive report with AI insights...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="text-red-600 flex-shrink-0" size={20} />
            <h3 className="text-base sm:text-lg font-semibold text-red-900">Error Loading Report</h3>
          </div>
          <p className="text-sm sm:text-base text-red-700 mb-4">{error}</p>
          <button
            onClick={fetchReport}
            className="px-4 py-2 text-sm sm:text-base bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!report) return null;

  const { data, insights } = report;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <button
            onClick={fetchReport}
            className="w-full sm:w-auto px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
          >
            <Activity size={18} />
            Refresh Report
          </button>
        </div>
        <p className="text-xs sm:text-sm text-gray-600">
          Generated on {new Date(report.generatedAt).toLocaleString()}
        </p>
      </div>

      {/* Executive Summary */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2">
          <Target size={20} className="sm:w-6 sm:h-6" />
          Executive Summary
        </h2>
        <p className="text-sm sm:text-base lg:text-lg leading-relaxed">{insights.executiveSummary}</p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
        <MetricCard
          title="Total Projects"
          value={data.overview.totalProjects}
          icon={<Briefcase />}
          color="blue"
        />
        <MetricCard
          title="Total Tasks"
          value={data.overview.totalTasks}
          icon={<Target />}
          color="green"
        />
        <MetricCard
          title="Total Teams"
          value={data.overview.totalTeams}
          icon={<Users />}
          color="purple"
        />
        <MetricCard
          title="Team Members"
          value={data.overview.totalUsers}
          icon={<Users />}
          color="orange"
        />
      </div>

      {/* Project Health Analysis */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
          <Activity size={20} className="sm:w-6 sm:h-6 text-blue-600" />
          Project Health Analysis
        </h2>
        <div className="mb-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
            <span className="text-sm sm:text-base text-gray-700 font-medium">Overall Health:</span>
            <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${getHealthColor(insights.projectHealthAnalysis.overall)}`}>
              {insights.projectHealthAnalysis.overall}
            </span>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <CheckCircle size={16} className="sm:w-[18px] sm:h-[18px] text-green-600" />
              Strengths
            </h3>
            <ul className="space-y-2">
              {insights.projectHealthAnalysis.strengths.map((strength, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-gray-700 pl-3 sm:pl-4 border-l-2 border-green-500">
                  {strength}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <AlertTriangle size={16} className="sm:w-[18px] sm:h-[18px] text-yellow-600" />
              Concerns
            </h3>
            <ul className="space-y-2">
              {insights.projectHealthAnalysis.concerns.map((concern, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-gray-700 pl-3 sm:pl-4 border-l-2 border-yellow-500">
                  {concern}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Project Status Distribution */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">Project Status Distribution</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatusCard label="To Do" count={data.projectMetrics.byStatus.todo} color="gray" />
          <StatusCard label="In Progress" count={data.projectMetrics.byStatus['in-progress']} color="blue" />
          <StatusCard label="Completed" count={data.projectMetrics.byStatus.completed} color="green" />
          <StatusCard label="Overdue" count={data.projectMetrics.byStatus.overdue} color="red" />
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="sm:w-6 sm:h-6 text-green-600" />
          Key Insights
        </h2>
        <div className="space-y-3">
          {insights.keyInsights.map((insight, idx) => (
            <div key={idx} className="flex items-start gap-2 sm:gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0">
                {idx + 1}
              </div>
              <p className="text-xs sm:text-sm text-gray-800">{insight}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
          <Target size={20} className="sm:w-6 sm:h-6 text-purple-600" />
          Recommendations
        </h2>
        <div className="space-y-4">
          {insights.recommendations.map((rec, idx) => (
            <div key={idx} className="border-l-4 border-purple-500 pl-3 sm:pl-4 py-2">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(rec.priority)}`}>
                  {rec.priority} Priority
                </span>
                <span className="text-xs sm:text-sm text-gray-600">• {rec.category}</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-gray-900 mb-1">{rec.recommendation}</p>
              <p className="text-xs sm:text-sm text-gray-600">Impact: {rec.impact}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Risks and Alerts */}
      {insights.risksAndAlerts.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle size={20} className="sm:w-6 sm:h-6 text-red-600" />
            Risks & Alerts
          </h2>
          <div className="space-y-4">
            {insights.risksAndAlerts.map((risk, idx) => (
              <div key={idx} className={`border-l-4 ${getSeverityBorderColor(risk.severity)} pl-3 sm:pl-4 py-2`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(risk.severity)}`}>
                    {risk.severity} Severity
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-gray-900 mb-1">{risk.issue}</p>
                <p className="text-xs sm:text-sm text-gray-600">Action: {risk.action}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Contributors */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
          <Award size={20} className="sm:w-6 sm:h-6 text-yellow-600" />
          Top Contributors
        </h2>
        <div className="space-y-3">
          {data.userMetrics.topContributors.map((user, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg gap-3">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0">
                  #{idx + 1}
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs sm:text-sm text-gray-600">{user.role}</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm sm:text-base font-semibold text-gray-900">{user.completionRate}%</p>
                <p className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">{user.completedTasks}/{user.assignedTasks} tasks</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trends */}
      <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold mb-4 flex items-center gap-2 text-green-700">
            <TrendingUp size={18} className="sm:w-5 sm:h-5" />
            Positive Trends
          </h3>
          <ul className="space-y-2">
            {insights.trends.positive.map((trend, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                <CheckCircle size={16} className="sm:w-[18px] sm:h-[18px] text-green-600 flex-shrink-0 mt-0.5" />
                <span>{trend}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold mb-4 flex items-center gap-2 text-red-700">
            <TrendingDown size={18} className="sm:w-5 sm:h-5" />
            Areas for Improvement
          </h3>
          <ul className="space-y-2">
            {insights.trends.negative.map((trend, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                <AlertTriangle size={16} className="sm:w-[18px] sm:h-[18px] text-red-600 flex-shrink-0 mt-0.5" />
                <span>{trend}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
          <Calendar size={20} className="sm:w-6 sm:h-6" />
          Immediate Next Steps
        </h2>
        <ol className="space-y-2">
          {insights.nextSteps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm">
              <span className="font-bold flex-shrink-0">{idx + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// Helper Components
function MetricCard({ title, value, icon, color }) {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${colorClasses[color]} flex items-center justify-center mb-2 sm:mb-3`}>
        {icon}
      </div>
      <h3 className="text-gray-600 text-xs sm:text-sm mb-1">{title}</h3>
      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function StatusCard({ label, count, color }) {
  const colorClasses = {
    gray: 'bg-gray-100 text-gray-800 border-gray-300',
    blue: 'bg-blue-100 text-blue-800 border-blue-300',
    green: 'bg-green-100 text-green-800 border-green-300',
    red: 'bg-red-100 text-red-800 border-red-300',
  };

  return (
    <div className={`rounded-lg p-3 sm:p-4 border-2 ${colorClasses[color]}`}>
      <p className="text-xs sm:text-sm font-medium mb-1">{label}</p>
      <p className="text-xl sm:text-2xl font-bold">{count}</p>
    </div>
  );
}

// Helper Functions
function getHealthColor(health) {
  const colors = {
    Excellent: 'bg-green-100 text-green-800',
    Good: 'bg-blue-100 text-blue-800',
    Fair: 'bg-yellow-100 text-yellow-800',
    Poor: 'bg-red-100 text-red-800',
  };
  return colors[health] || 'bg-gray-100 text-gray-800';
}

function getPriorityColor(priority) {
  const colors = {
    High: 'bg-red-100 text-red-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-green-100 text-green-800',
  };
  return colors[priority] || 'bg-gray-100 text-gray-800';
}

function getSeverityColor(severity) {
  const colors = {
    High: 'bg-red-100 text-red-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-blue-100 text-blue-800',
  };
  return colors[severity] || 'bg-gray-100 text-gray-800';
}

function getSeverityBorderColor(severity) {
  const colors = {
    High: 'border-red-500',
    Medium: 'border-yellow-500',
    Low: 'border-blue-500',
  };
  return colors[severity] || 'border-gray-500';
}