import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { role } = await request.json();
    const validRole = role === 'admin' ? 'admin' : 'student';

    const response = NextResponse.json({
      success: true,
      role: validRole,
      redirect: validRole === 'admin' ? '/admin' : '/dashboard',
    });

    // Set demo session cookie for 7 days
    response.cookies.set('syllabus_demo_session', validRole, {
      path: '/',
      httpOnly: false, // allow client-side detection if needed
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to initialize demo session' },
      { status: 500 }
    );
  }
}

