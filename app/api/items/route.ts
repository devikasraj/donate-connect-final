import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const donorId = searchParams.get('donorId');
    const status = searchParams.get('status');

    let whereClause: any = {};

    if (donorId) {
      whereClause.donorId = parseInt(donorId);
    }

    if (status) {
      whereClause.status = status;
    }

    const items = await prisma.item.findMany({
      where: whereClause,
      include: {
        donor: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(items);
  } catch (error) {
    console.error('Error fetching items:', error);
    return NextResponse.json({ error: 'Failed to fetch items' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { title, description, category, condition, images, location, donorId } = await req.json();

    if (!title || !description || !category || !condition || !location || !donorId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const item = await prisma.item.create({
      data: {
        title,
        description,
        category,
        condition,
        images,
        location,
        status: 'available',
        donorId: parseInt(donorId),
      },
      include: {
        donor: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },
      },
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error creating item:', error);
    return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
  }
}