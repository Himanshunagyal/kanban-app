import { NextResponse } from 'next/server';
import Task from '../../../lib/models/Task';
import { connectDB } from '../../../lib/db';
import { verifyToken } from '../../../lib/auth-middleware';

export async function GET(request) {
  await connectToDatabase();
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const tasks = await Task.find().populate('project assignedTo');
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  await connectToDatabase();
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const decoded = verifyToken(token);
    const { title, description, project, assignedTo, status } = await request.json();
    const task = new Task({ title, description, project, assignedTo, status: status || 'todo' });
    await task.save();
    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function PUT(request) {
  await connectToDatabase();
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const decoded = verifyToken(token);
    const { taskId, title, description, project, assignedTo, status } = await request.json();
    const task = await Task.findById(taskId);
    if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });

    task.title = title || task.title;
    task.description = description || task.description;
    task.project = project || task.project;
    task.assignedTo = assignedTo || task.assignedTo;
    task.status = status || task.status;
    await task.save();
    return NextResponse.json(task);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  await connectDB();
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const decoded = verifyToken(token);
    const { taskId } = await request.json();
    const task = await Task.findByIdAndDelete(taskId);
    if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });

    return NextResponse.json({ message: 'Task deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}