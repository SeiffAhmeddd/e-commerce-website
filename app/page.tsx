import { db } from '@/lib/db'
import Hero from '@/components/store/hero'
import FeaturedProducts from '@/components/store/featured-products'
import Categories from '@/components/store/categories'
import Navbar from '@/components/store/navbar'
import Footer from '@/components/store/footer'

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

async function getActiveBanner() {
  return await db.banner.findFirst({
    where: {
      isActive: true,
    },
    orderBy: {
      order: 'asc',
    },
  })
}

export default async function HomePage() {
  const [featuredProducts, categories, banner] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
    getActiveBanner(),
  ])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero banner={banner || undefined} />
        <FeaturedProducts products={featuredProducts} />
        <Categories categories={categories} />
      </main>
      <Footer />
    </div>
  )
}
