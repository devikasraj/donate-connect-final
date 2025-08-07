import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const request = await prisma.request.findUnique({ 
      where: { id: Number(params.id) },
      include: {
        item: {
          include: {
            donor: {
              select: {
                id: true,
                name: true,
                location: true,
              },
            },
          },
        },
        receiver: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },
      },
    });
    
    if (!request) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }
    
    return NextResponse.json(request);
  } catch (error) {
    console.error('Error fetching request:', error);
    return NextResponse.json({ error: 'Failed to fetch request' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await req.json();
    const request = await prisma.request.update({ 
      where: { id: Number(params.id) }, 
      data,
      include: {
        item: {
          include: {
            donor: {
              select: {
                id: true,
                name: true,
                location: true,
              },
            },
          },
        },
        receiver: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },
      },
    });
    return NextResponse.json(request);
  } catch (error) {
    console.error('Error updating request:', error);
    return NextResponse.json({ error: 'Failed to update request' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.request.delete({ where: { id: Number(params.id) } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting request:', error);
    return NextResponse.json({ error: 'Failed to delete request' }, { status: 500 });
  }
}