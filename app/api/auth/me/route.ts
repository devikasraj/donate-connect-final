import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  // For now, return a simple response
  // In a real app, you'd check for authentication tokens/sessions
  return NextResponse.json({ message: 'User info endpoint' });
} 