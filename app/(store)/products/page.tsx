import { db } from '@/lib/db'
import ProductsGrid from '@/components/store/products-grid'
import ProductFilters from '@/components/store/product-filters'

async function getProducts(searchParams: any) {
  const { category, search, sort } = searchParams

  const where: any = {
    isArchived: false,
  }

  if (category) {
    where.categoryId = category
  }

  if (search) {
    where.name = {
      contains: search,
    }
  }

  let orderBy: any = { createdAt: 'desc' }

  if (sort === 'price-asc') {
    orderBy = { price: 'asc' }
  } else if (sort === 'price-desc') {
    orderBy = { price: 'desc' }
  }

  const products = await db.product.findMany({
    where,
    include: {
      images: true,
      category: true,
    },
    orderBy,
  })

  return products
}

async function getCategories() {
  return await db.category.findMany()
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: any
}) {
  const [products, categories] = await Promise.all([
    getProducts(searchParams),
    getCategories(),
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">All Products</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <ProductFilters categories={categories} />
        </aside>
        
        <main className="lg:col-span-3">
          <ProductsGrid products={products.map(product => ({
            ...product,
            price: product.price.toNumber()
          }))} />
        </main>
      </div>
    </div>
  )
}
