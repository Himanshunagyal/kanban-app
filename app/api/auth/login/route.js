// // api/auth/login/route.js

// import { connectDB } from '@/lib/db';
// import User from '@/lib/models/User';
// import { NextResponse } from 'next/server';
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';

// export async function POST(request) {
//   await connectDB();
//   const { email, password } = await request.json();

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return NextResponse.json({ error: 'User not found' }, { status: 400 });

//     const isValid = await bcrypt.compare(password, user.password);
//     if (!isValid) return NextResponse.json({ error: 'Invalid password' }, { status: 400 });

//     const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });

//     // Prepare user without password
//     const userWithoutPassword = user.toObject();
//     delete userWithoutPassword.password;

//     // Create response with JSON body
//     const response = NextResponse.json({ token, user: userWithoutPassword });

//     // Set HTTP-only cookie
//     response.cookies.set('token', token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production', // Secure in production
//       sameSite: 'strict',
//       maxAge: 3600, // 1 hour
//       path: '/',
//     });

//     return response;
//   } catch (error) {
//     console.error('Login error:', error);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }












// app/api/auth/login/route.js

import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 400 });
    }

    // Verify password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 400 });
    }

    // Create JWT token with longer expiry
    const token = jwt.sign(
      { userId: user._id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '7d' }
    );

    // Prepare user object without password
    const userWithoutPassword = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      teamId: user.teamId,
      avatar: user.avatar
    };

    // Create response
    const response = NextResponse.json({ 
      token, 
      user: userWithoutPassword,
      message: 'Login successful'
    });

    // Set HTTP-only cookie (match signup cookie settings)
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax', // Changed from 'strict' to 'lax' for better compatibility
      maxAge: 60 * 60 * 24 * 7, // 7 days (match signup)
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}