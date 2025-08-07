import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = parseInt(params.id)
    
    if (isNaN(userId)) {
      return NextResponse.json({ error: 'Invalid user ID' }, { status: 400 })
    }

    // Delete user's donation items
    await prisma.donationItem.deleteMany({
      where: { donorId: userId }
    })

    // Delete user's donation requests
    await prisma.donationRequest.deleteMany({
      where: { 
        OR: [
          { receiverId: userId },
          { item: { donorId: userId } }
        ]
      }
    })

    // Delete user's chat messages
    await prisma.chatMessage.deleteMany({
      where: { 
        OR: [
          { senderId: userId },
          { request: { receiverId: userId } },
          { request: { item: { donorId: userId } } }
        ]
      }
    })

    // Delete chat rooms
    await prisma.chatRoom.deleteMany({
      where: {
        OR: [
          { request: { receiverId: userId } },
          { request: { item: { donorId: userId } } }
        ]
      }
    })

    // Finally delete the user
    await prisma.user.delete({
      where: { id: userId }
    })

    return NextResponse.json({ message: 'User deleted successfully' })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 })
  }
} 