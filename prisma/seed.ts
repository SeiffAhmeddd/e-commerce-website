import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  console.log('✓ Admin user created:', admin.email)

  // Create categories
  const electronics = await prisma.category.upsert({
    where: { id: 'electronics-cat' },
    update: {},
    create: {
      id: 'electronics-cat',
      name: 'Electronics',
    },
  })

  const fashion = await prisma.category.upsert({
    where: { id: 'fashion-cat' },
    update: {},
    create: {
      id: 'fashion-cat',
      name: 'Fashion',
    },
  })

  const home = await prisma.category.upsert({
    where: { id: 'home-cat' },
    update: {},
    create: {
      id: 'home-cat',
      name: 'Home & Living',
    },
  })

  console.log('✓ Categories created')

  // Create sample products
  const products = [
    {
      name: 'Wireless Headphones',
      description: 'Premium noise-cancelling wireless headphones with 30-hour battery life.',
      price: 299.99,
      stock: 50,
      categoryId: electronics.id,
      isFeatured: true,
      images: [
        { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
      ],
    },
    {
      name: 'Smart Watch',
      description: 'Fitness tracker with heart rate monitor and GPS.',
      price: 399.99,
      stock: 30,
      categoryId: electronics.id,
      isFeatured: true,
      images: [
        { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800' },
      ],
    },
    {
      name: 'Classic T-Shirt',
      description: '100% cotton comfortable t-shirt in various colors.',
      price: 29.99,
      stock: 100,
      categoryId: fashion.id,
      images: [
        { url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800' },
      ],
    },
    {
      name: 'Denim Jeans',
      description: 'Classic fit denim jeans with premium quality fabric.',
      price: 79.99,
      stock: 75,
      categoryId: fashion.id,
      isFeatured: false,
      images: [
        { url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800' },
      ],
    },
    {
      name: 'Ceramic Vase',
      description: 'Handcrafted ceramic vase perfect for home decoration.',
      price: 49.99,
      stock: 25,
      categoryId: home.id,
      images: [
        { url: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800' },
      ],
    },
    {
      name: 'Throw Pillow Set',
      description: 'Set of 2 decorative throw pillows with premium fabric.',
      price: 39.99,
      stock: 60,
      categoryId: home.id,
      isFeatured: true,
      images: [
        { url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800' },
      ],
    },
  ]

  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        images: {
          create: product.images,
        },
      },
    })
  }

  console.log('✓ Sample products created')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
