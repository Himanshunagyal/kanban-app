// // lib/auth.js
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
// import User from './models/User';

// export async function register(email, password, name, role) {
//   const hashedPassword = await bcrypt.hash(password, 10);
//   const user = new User({ email, password: hashedPassword, name, role });
//   await user.save();
//   return user;
// }

// export async function login(email, password) {
//   const user = await User.findOne({ email });
//   if (!user) throw new Error('User not found');
//   const isValid = await bcrypt.compare(password, user.password);
//   if (!isValid) throw new Error('Invalid password');
//   const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);
//   return { token, user };
// }

// export function verifyToken(token) {
//   try {
//     return jwt.verify(token, process.env.JWT_SECRET);
//   } catch (error) {
//     throw new Error('Invalid token');
//   }
// }


import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

export function verifyToken(request) {
  try {
    // Get token from cookie
    const token = request.cookies.get('token')?.value;
    
    if (!token) {
      return { 
        error: NextResponse.json({ error: 'No token provided' }, { status: 401 }),
        userId: null 
      };
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    return { 
      userId: decoded.userId,
      role: decoded.role,
      error: null 
    };
  } catch (error) {
    console.error('Token verification error:', error);
    return { 
      error: NextResponse.json({ error: 'Invalid token' }, { status: 401 }),
      userId: null 
    };
  }
}