import { db } from '@/lib/db'
import Categories from '@/components/store/categories'

export const revalidate = 0

async function getCategories() {
  const categories = await db.category.findMany({
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
    orderBy: {
      name: 'asc',
    },
  })

  return categories
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="min-h-screen bg-white">
      <Categories categories={categories} />
    </div>
  )
}
