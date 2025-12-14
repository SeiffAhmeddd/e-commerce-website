import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function PATCH(
  req: Request,
  { params }: { params: { categoryId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { name } = body

    const category = await db.category.update({
      where: { id: params.categoryId },
      data: { name },
    })

    return NextResponse.json(category)
  } catch (error) {
    console.error('[CATEGORY_PATCH]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { categoryId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const category = await db.category.delete({
      where: { id: params.categoryId },
    })

    return NextResponse.json(category)
  } catch (error) {
    console.error('[CATEGORY_DELETE]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}
