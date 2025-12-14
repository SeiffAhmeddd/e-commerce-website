'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { useCart } from '@/hooks/use-cart'

import { ModeToggle } from '@/components/mode-toggle'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cart = useCart()

  const itemCount = cart.items.reduce((total, item) => total + item.quantity, 0)

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 dark:bg-black dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold uppercase tracking-[0.2em] dark:text-white" style={{ fontFamily: "'Baskerville Display PT', serif" }}>
            VIEGO
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 transition dark:text-gray-300 dark:hover:text-white">
              Home
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-gray-900 transition dark:text-gray-300 dark:hover:text-white">
              Products
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-gray-900 transition dark:text-gray-300 dark:hover:text-white">
              Categories
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <ModeToggle />
            <Link href="/cart">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Products
            </Link>
            <Link
              href="/categories"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Categories
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
