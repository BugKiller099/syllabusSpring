import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: NextRequest) {
  try {
    const { email, password, fullName } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const supabaseAdmin = createAdminClient();

    // 1. Create or confirm user directly with admin client (bypasses email confirmation gate)
    const { data: userData, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName || 'Bihar STET Aspirant',
      },
    });

    let userId = userData?.user?.id;

    if (createError) {
      // If user already exists, update their password and confirm their email
      if (createError.message.toLowerCase().includes('already') || createError.message.toLowerCase().includes('exists')) {
        const { data: listData } = await supabaseAdmin.auth.admin.listUsers();
        const existing = listData?.users?.find((u) => u.email?.toLowerCase() === email.toLowerCase());
        if (existing) {
          userId = existing.id;
          await supabaseAdmin.auth.admin.updateUserById(existing.id, {
            password,
            email_confirm: true,
            user_metadata: { full_name: fullName || 'Bihar STET Aspirant' },
          });
        } else {
          return NextResponse.json({ success: false, error: createError.message }, { status: 400 });
        }
      } else {
        return NextResponse.json({ success: false, error: createError.message }, { status: 400 });
      }
    }

    // 2. Ensure profile record exists
    if (userId) {
      await supabaseAdmin.from('profiles').upsert({
        id: userId,
        full_name: fullName || 'Bihar STET Aspirant',
        role: 'student',
        preferred_language: 'en',
        daily_goal: 30,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Account created and verified successfully.',
      userId,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Registration failed' },
      { status: 500 }
    );
  }
}

