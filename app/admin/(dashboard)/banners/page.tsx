import { db } from '@/lib/db'
import BannersClient from '@/components/admin/banners-client'

async function getBanners() {
  const banners = await db.banner.findMany({
    orderBy: {
      order: 'asc',
    },
  })

  return banners
}

export default async function BannersPage() {
  const banners = await getBanners()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Banners</h2>
        <p className="text-muted-foreground">Manage homepage banners and promotional content</p>
      </div>

      <BannersClient banners={banners} />
    </div>
  )
}
