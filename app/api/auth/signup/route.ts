import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(req: NextRequest) {
  console.log('🔵 Signup API called');
  
  try {
    const body = await req.json();
    console.log('📝 Request body received');
    
    const { email, password, name, role, location, phone } = body;

    if (!email || !password || !name || !role || !location) {
      console.log('❌ Missing required fields');
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    console.log('🔍 Checking for existing user...');
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      console.log('❌ Email already in use');
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    }

    console.log('🔐 Hashing password...');
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log('👤 Creating user...');
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role,
        location,
        phone,
      },
    });

    console.log('✅ User created successfully:', { id: user.id, email: user.email, role: user.role });
    
    return NextResponse.json({ 
      id: user.id, 
      email: user.email, 
      name: user.name, 
      role: user.role, 
      location: user.location, 
      phone: user.phone 
    });
    
  } catch (error) {
    console.error('❌ Signup error:', error);
    
    // Check if it's a Prisma error
    if (error instanceof Error) {
      if (error.message.includes('prisma')) {
        return NextResponse.json({ error: 'Database error occurred' }, { status: 500 });
      }
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 