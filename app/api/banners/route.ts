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
    const { title, subtitle, imageUrl, buttonText, buttonLink, isActive, order } = body

    const banner = await db.banner.create({
      data: {
        title,
        subtitle,
        imageUrl,
        buttonText,
        buttonLink,
        isActive,
        order: order || 0,
      },
    })

    return NextResponse.json(banner)
  } catch (error) {
    console.error('[BANNERS_POST]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

export async function GET() {
  try {
    const banners = await db.banner.findMany({
      orderBy: {
        order: 'asc',
      },
    })

    return NextResponse.json(banners)
  } catch (error) {
    console.error('[BANNERS_GET]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}
