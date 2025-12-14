import { db } from '@/lib/db'
import Hero from '@/components/store/hero'
import FeaturedProducts from '@/components/store/featured-products'
import Categories from '@/components/store/categories'

async function getFeaturedProducts() {
  return await db.product.findMany({
    where: {
      isFeatured: true,
      isArchived: false,
    },
    include: {
      images: true,
      category: true,
    },
    take: 6,
  })
}

async function getCategories() {
  return await db.category.findMany({
    include: {
      _count: {
        select: { products: true },
      },
    },
  })
}

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ])

  return (
    <div>
      <Hero />
      <FeaturedProducts products={featuredProducts.map(product => ({
        ...product,
        price: product.price.toNumber()
      }))} />
      <Categories categories={categories} />
    </div>
  )
}
