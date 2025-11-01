import { NextResponse } from 'next/server';
import Comment from '../../../lib/models/Comment';
import { connectDB } from '../../../lib/db';
import { verifyToken } from '../../../lib/auth-middleware';

export async function GET(request) {
  await connectDB();
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const comments = await Comment.find().populate('user task project');
    return NextResponse.json(comments);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  await connectDB();
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const decoded = verifyToken(token);
    const { content, task, project } = await request.json();
    const comment = new Comment({ content, task, project, user: decoded.userId });
    await comment.save();
    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function PUT(request) {
  await connectDB();
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const decoded = verifyToken(token);
    const { commentId, content } = await request.json();
    const comment = await Comment.findById(commentId);
    if (!comment) return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
    if (comment.user.toString() !== decoded.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    comment.content = content || comment.content;
    await comment.save();
    return NextResponse.json(comment);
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
    const { commentId } = await request.json();
    const comment = await Comment.findById(commentId);
    if (!comment) return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
    if (comment.user.toString() !== decoded.userId && decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await comment.deleteOne();
    return NextResponse.json({ message: 'Comment deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}