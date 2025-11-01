// app/api/users/[id]/route.js

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import { verifyToken } from '@/lib/auth-middleware';
import bcrypt from 'bcryptjs';

// GET single user
export async function GET(request, { params }) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const user = await User.findById(params.id).select('-password').populate('teams', 'name');
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}

// PUT update user
export async function PUT(request, { params }) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  // Only admin can update other users, users can update themselves
  if (auth.role !== 'admin' && auth.userId !== params.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    // If password is being updated, hash it
    if (body.password) {
      body.password = await bcrypt.hash(body.password, 10);
    }
    
    const user = await User.findByIdAndUpdate(
      params.id,
      { ...body, updatedAt: new Date() },
      { new: true }
    ).select('-password').populate('teams', 'name');
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

// DELETE user (admin only)
export async function DELETE(request, { params }) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  if (auth.role !== 'admin') {
    return NextResponse.json({ error: 'Only admins can delete users' }, { status: 403 });
  }

  try {
    await connectDB();
    const user = await User.findByIdAndDelete(params.id);
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}