import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(
  req: Request,
  { params }: { params: { productId: string } }
) {
  try {
    const product = await db.product.findUnique({
      where: { id: params.productId },
      include: {
        category: true,
        images: true,
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('[PRODUCT_GET]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { productId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { name, description, price, stock, categoryId, isFeatured, isArchived, images } = body

    // Delete existing images
    await db.image.deleteMany({
      where: { productId: params.productId },
    })

    // Update product with new images
    const product = await db.product.update({
      where: { id: params.productId },
      data: {
        name,
        description,
        price,
        stock,
        categoryId,
        isFeatured,
        isArchived,
        images: {
          create: images.map((url: string) => ({ url })),
        },
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('[PRODUCT_PATCH]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { productId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const product = await db.product.delete({
      where: { id: params.productId },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('[PRODUCT_DELETE]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}
