import { db } from '@/lib/db'
import CategoriesClient from '@/components/admin/categories-client'

async function getCategories() {
  const categories = await db.category.findMany({
    include: {
      _count: {
        select: { products: true },
      },
    },
    orderBy: { name: 'asc' },
  })

  return categories
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Categories</h2>
        <p className="text-muted-foreground">Manage product categories</p>
      </div>

      <CategoriesClient categories={categories} />
    </div>
  )
}
