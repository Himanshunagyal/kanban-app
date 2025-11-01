// import { NextResponse } from 'next/server';
// import User from '../../../lib/models/User';
// import { connectDB } from '../../../lib/db';
// import { verifyToken, register } from '../../../lib/auth';

// export async function GET(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     if (decoded.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     const users = await User.find().populate('teams');
//     return NextResponse.json(users);
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function POST(request) {
//   await connectDB();
//   const { email, password, name, role } = await request.json();

//   try {
//     const user = await register(email, password, name, role || 'member');
//     return NextResponse.json(user, { status: 201 });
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
//     const { name, email } = await request.json();
//     const user = await User.findById(decoded.userId);
//     if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

//     user.name = name || user.name;
//     user.email = email || user.email;
//     await user.save();
//     return NextResponse.json(user);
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

//     const { userId } = await request.json();
//     const user = await User.findByIdAndDelete(userId);
//     if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

//     return NextResponse.json({ message: 'User deleted' });
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }


import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import { verifyToken } from '@/lib/auth-middleware';

// GET all users
export async function GET(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const users = await User.find().select('-password');
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

// POST create new user
export async function POST(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const body = await request.json();
    const user = await User.create(body);
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}