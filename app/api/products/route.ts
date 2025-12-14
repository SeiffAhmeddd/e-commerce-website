import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { name, description, price, stock, categoryId, isFeatured, isArchived, images } = body

    const product = await db.product.create({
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
    console.error('[PRODUCTS_POST]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function GET() {
  try {
    const products = await db.product.findMany({
      include: {
        category: true,
        images: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('[PRODUCTS_GET]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}
