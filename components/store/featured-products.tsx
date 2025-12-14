'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/hooks/use-cart'

interface Product {
  id: string
  name: string
  price: any
  images: { url: string }[]
  category: { name: string }
}

interface FeaturedProductsProps {
  products: Product[]
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  const cart = useCart()

  const handleAddToCart = (product: Product) => {
    cart.addItem({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.images[0]?.url || '',
    })
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Products</h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">Handpicked items just for you</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-white dark:bg-black border dark:border-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
          >
            <Link href={`/products/${product.id}`}>
              <div className="relative h-64 bg-gray-100 dark:bg-gray-900">
                {product.images[0] ? (
                  <Image
                    src={product.images[0].url}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No image
                  </div>
                )}
              </div>
            </Link>
            <div className="p-6">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{product.category.name}</p>
              <Link href={`/products/${product.id}`}>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 hover:text-gray-700 dark:hover:text-gray-300">
                  {product.name}
                </h3>
              </Link>
              <div className="flex items-center justify-between mt-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatPrice(Number(product.price))}
                </p>
                <Button
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                  className="gap-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No featured products available
        </div>
      )}
    </section>
  )
}
