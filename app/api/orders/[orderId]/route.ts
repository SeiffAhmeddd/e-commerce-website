import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function PATCH(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { status } = body

    const order = await db.order.update({
      where: { id: params.orderId },
      data: { status },
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error('[ORDER_PATCH]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const order = await db.order.delete({
      where: { id: params.orderId },
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error('[ORDER_DELETE]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}
