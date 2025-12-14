'use client'

import Link from 'next/link'
import { FolderTree } from 'lucide-react'

interface Category {
  id: string
  name: string
  _count: {
    products: number
  }
}

interface CategoriesProps {
  categories: Category[]
}

export default function Categories({ categories }: CategoriesProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-black transition-colors duration-300">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Shop by Category</h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">Browse our curated collections</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.id}`}
            className="bg-white dark:bg-black border dark:border-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1 text-center group"
          >
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gray-900 dark:group-hover:bg-gray-600 transition-colors">
              <FolderTree className="h-8 w-8 text-gray-600 dark:text-gray-300 group-hover:text-white transition-colors" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{category.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{category._count.products} products</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
