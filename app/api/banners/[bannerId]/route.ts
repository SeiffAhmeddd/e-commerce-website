import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(
  req: Request,
  { params }: { params: { bannerId: string } }
) {
  try {
    const banner = await db.banner.findUnique({
      where: { id: params.bannerId },
    })

    return NextResponse.json(banner)
  } catch (error) {
    console.error('[BANNER_GET]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { bannerId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { title, subtitle, imageUrl, buttonText, buttonLink, isActive, order } = body

    const banner = await db.banner.update({
      where: { id: params.bannerId },
      data: {
        title,
        subtitle,
        imageUrl,
        buttonText,
        buttonLink,
        isActive,
        order,
      },
    })

    return NextResponse.json(banner)
  } catch (error) {
    console.error('[BANNER_PATCH]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { bannerId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const banner = await db.banner.delete({
      where: { id: params.bannerId },
    })

    return NextResponse.json(banner)
  } catch (error) {
    console.error('[BANNER_DELETE]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}
