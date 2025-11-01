// import { NextResponse } from 'next/server';
// import Project from '../../../lib/models/Project';
// import { connectDB, connectToDatabase } from '../../../lib/db';
// import { verifyToken } from '../../../lib/auth';

// export async function GET(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     const projects = await Project.find().populate('team tasks');
//     return NextResponse.json(projects);
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function POST(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     if (decoded.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     const { name, description, team } = await request.json();
//     const project = new Project({ name, description, team });
//     await project.save();
//     return NextResponse.json(project, { status: 201 });
//   } catch (error) {
//     return NextResponse.json({ error: error.message }, { status: 400 });
//   }
// }

// export async function PUT(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     if (decoded.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     const { projectId, name, description, team } = await request.json();
//     const project = await Project.findById(projectId);
//     if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });

//     project.name = name || project.name;
//     project.description = description || project.description;
//     project.team = team || project.team;
//     await project.save();
//     return NextResponse.json(project);
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function DELETE(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     if (decoded.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     const { projectId } = await request.json();
//     const project = await Project.findByIdAndDelete(projectId);
//     if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });

//     return NextResponse.json({ message: 'Project deleted' });
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }





// app/api/projects/route.js
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import { verifyToken } from '@/lib/auth-middleware';

// GET all projects
export async function GET(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    
    // Get projects based on user role
    let projects;
    if (auth.role === 'admin') {
      // Admin sees all projects
      projects = await Project.find()
        .populate('team', 'name')
        .populate('manager', 'name email')
        .populate('members', 'name email')
        .sort({ createdAt: -1 });
    } else if (auth.role === 'manager') {
      // Manager sees projects they manage or are members of
      projects = await Project.find({
        $or: [
          { manager: auth.userId },
          { members: auth.userId }
        ]
      })
        .populate('team', 'name')
        .populate('manager', 'name email')
        .populate('members', 'name email')
        .sort({ createdAt: -1 });
    } else {
      // Members see only their assigned projects
      projects = await Project.find({ members: auth.userId })
        .populate('team', 'name')
        .populate('manager', 'name email')
        .populate('members', 'name email')
        .sort({ createdAt: -1 });
    }
    
    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

// POST create new project
export async function POST(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  // Only admin and manager can create projects
  if (auth.role === 'member') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    const project = await Project.create({
      name: body.name,
      description: body.description,
      team: body.team || body.teamId || null,
      manager: body.manager || body.managerId,
      members: body.members || [],
      deadline: body.deadline,
      status: body.status || 'todo'
    });
    
    await project.populate('team', 'name');
    await project.populate('manager', 'name email');
    await project.populate('members', 'name email');
    
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

// PUT update existing project
export async function PUT(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  // Only admin and manager can update projects
  if (auth.role === 'member') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    if (!body._id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    // Check if project exists
    const existingProject = await Project.findById(body._id);
    if (!existingProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    // If manager role, verify they own this project
    if (auth.role === 'manager' && existingProject.manager.toString() !== auth.userId) {
      return NextResponse.json({ error: 'Unauthorized to update this project' }, { status: 403 });
    }

    // Update project
    const updateData = {
      name: body.name,
      description: body.description,
      team: body.team || body.teamId || null,
      manager: body.manager || body.managerId,
      members: body.members || [],
      deadline: body.deadline,
      status: body.status
    };

    const updatedProject = await Project.findByIdAndUpdate(
      body._id,
      updateData,
      { new: true, runValidators: true }
    )
      .populate('team', 'name')
      .populate('manager', 'name email')
      .populate('members', 'name email');

    return NextResponse.json(updatedProject);
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

// DELETE remove project
export async function DELETE(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  // Only admin can delete projects
  if (auth.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized. Only admins can delete projects' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    if (!body._id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    const deletedProject = await Project.findByIdAndDelete(body._id);
    
    if (!deletedProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      message: 'Project deleted successfully',
      deletedProject: {
        _id: deletedProject._id,
        name: deletedProject.name
      }
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}