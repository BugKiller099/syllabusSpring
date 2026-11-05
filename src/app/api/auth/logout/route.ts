import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully' });

  // Clear demo session cookie
  response.cookies.set('syllabus_demo_session', '', {
    path: '/',
    maxAge: 0,
  });

  return response;
}

