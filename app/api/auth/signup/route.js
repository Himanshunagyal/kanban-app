// // import { connectDB } from "@/lib/db";
// // import User from "@/lib/models/User";
// // import { NextResponse } from "next/server";
// // import bcrypt from "bcryptjs";

// // export async function POST(req) {
// //   try {
// //     await connectDB();
// //     const { name, email, password } = await req.json();

// //     // check if user exists
// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       return NextResponse.json({ error: "User already exists" }, { status: 400 });
// //     }

// //     // hash password
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     // create new user
// //     const newUser = await User.create({
// //       name,
// //       email,
// //       password: hashedPassword,
// //     });

// //     return NextResponse.json({ message: "User created", user: newUser }, { status: 201 });
// //   } catch (err) {
// //     return NextResponse.json({ error: err.message }, { status: 500 });
// //   }
// // }















// import { connectDB } from "@/lib/db";
// import User from "@/lib/models/User";
// import { NextResponse } from "next/server";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// export async function POST(req) {
//   try {
//     await connectDB();
//     const { name, email, password } = await req.json();

//     // check if user exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return NextResponse.json({ error: "User already exists" }, { status: 400 });
//     }

//     // hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // create new user with default role
//     const newUser = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       role: 'member' // default role
//     });

//     // Create JWT token
//     const token = jwt.sign(
//       { userId: newUser._id, email: newUser.email },
//       process.env.JWT_SECRET,
//       { expiresIn: '7d' }
//     );

//     // Create response with token in cookie and user data
//     const response = NextResponse.json({ 
//       message: "User created successfully",
//       user: {
//         _id: newUser._id,
//         name: newUser.name,
//         email: newUser.email,
//         role: newUser.role
//       },
//       token: token
//     }, { status: 201 });

//     // Set HTTP-only cookie
//     response.cookies.set('token', token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: 'lax',
//       maxAge: 60 * 60 * 24 * 7 // 7 days
//     });

//     return response;

//   } catch (err) {
//     console.error('Signup error:', err);
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// }


















// app/api/auth/signup/route.js

import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user with default role
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'member' // default role
    });

    // Return success without token - user must login
    return NextResponse.json({ 
      message: "Account created successfully! Please login to continue.",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    }, { status: 201 });

  } catch (err) {
    console.error('Signup error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}