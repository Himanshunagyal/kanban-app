// app/api/projects/[id]/route.js

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import { verifyToken } from '@/lib/auth-middleware';

// GET single project
export async function GET(request, { params }) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const project = await Project.findById(params.id)
      .populate('team', 'name')
      .populate('manager', 'name email')
      .populate('members', 'name email');
    
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }
    
    return NextResponse.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 });
  }
}

// PUT update project
export async function PUT(request, { params }) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  if (auth.role === 'member') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    const updateData = {
      name: body.name,
      description: body.description,
      team: body.teamId || body.team,
      manager: body.managerId || body.manager,
      members: body.members,
      deadline: body.deadline,
      status: body.status,
      updatedAt: new Date()
    };
    
    const project = await Project.findByIdAndUpdate(
      params.id,
      updateData,
      { new: true }
    )
      .populate('team', 'name')
      .populate('manager', 'name email')
      .populate('members', 'name email');
    
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }
    
    return NextResponse.json(project);
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

// DELETE project
export async function DELETE(request, { params }) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  if (auth.role !== 'admin') {
    return NextResponse.json({ error: 'Only admins can delete projects' }, { status: 403 });
  }

  try {
    await connectDB();
    const project = await Project.findByIdAndDelete(params.id);
    
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}