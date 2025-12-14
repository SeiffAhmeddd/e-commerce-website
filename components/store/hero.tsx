'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

interface Banner {
  id: string
  title: string
  subtitle: string | null
  imageUrl: string
  buttonText: string | null
  buttonLink: string | null
}

interface HeroProps {
  banner?: Banner
}

export default function Hero({ banner }: HeroProps) {
  // Default content if no banner
  const title = banner?.title || 'Welcome to Our Store'
  const subtitle = banner?.subtitle || 'Discover premium products curated just for you. Shop the latest trends with confidence.'
  const buttonText = banner?.buttonText || 'Shop Now'
  const buttonLink = banner?.buttonLink || '/products'
  const hasImage = banner?.imageUrl

  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-black dark:to-black overflow-hidden transition-colors duration-300">
      {hasImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={banner.imageUrl}
            alt={title}
            fill
            className="object-cover opacity-20 dark:opacity-30"
            priority
          />
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href={buttonLink}>
              <Button size="lg" className="text-lg px-8 py-6 dark:bg-white dark:text-black dark:hover:bg-gray-200">
                {buttonText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
      
      {!hasImage && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 dark:bg-zinc-800 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70 dark:opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-200 dark:bg-zinc-800 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70 dark:opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 dark:bg-zinc-800 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70 dark:opacity-30 animate-blob animation-delay-4000"></div>
        </div>
      )}
    </section>
  )
}
