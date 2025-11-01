// middleware.js
import { NextResponse } from 'next/server';
import jwt from "jsonwebtoken";

// Force middleware to use Node.js runtime instead of Edge runtime
export const runtime = 'nodejs';

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  if (!token) {
    console.log('No token found, redirecting to login');
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    console.log('Token verified, allowing access');
    return NextResponse.next();
  } catch (error) {
    console.log('Token verification failed:', error.message);
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }
}

export const config = {
  matcher: ["/appp/dashboard/:path*", "/projects/:path*", "/tasks/:path*"],
};