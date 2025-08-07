import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const receiverId = searchParams.get('receiverId');
    const itemIds = searchParams.get('itemIds');

    let whereClause: any = {};

    if (receiverId) {
      whereClause.receiverId = parseInt(receiverId);
    }

    if (itemIds) {
      const itemIdArray = itemIds.split(',').map(id => parseInt(id));
      whereClause.itemId = { in: itemIdArray };
    }

    const requests = await prisma.request.findMany({
      where: whereClause,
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
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(requests);
  } catch (error) {
    console.error('Error fetching requests:', error);
    return NextResponse.json({ error: 'Failed to fetch requests' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { itemId, receiverId, receiverName, receiverLocation, message } = await req.json();

    if (!itemId || !receiverId || !receiverName || !receiverLocation || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const request = await prisma.request.create({
      data: {
        itemId: parseInt(itemId),
        donorId: 0, // This will be set from the item
        receiverId: parseInt(receiverId),
        receiverName,
        receiverLocation,
        message,
        status: 'pending',
      },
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

    // Update the donorId from the item
    await prisma.request.update({
      where: { id: request.id },
      data: { donorId: request.item.donorId },
    });

    return NextResponse.json(request);
  } catch (error) {
    console.error('Error creating request:', error);
    return NextResponse.json({ error: 'Failed to create request' }, { status: 500 });
  }
}