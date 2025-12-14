import { db } from '@/lib/db'
import { notFound } from 'next/navigation'
import ProductDetails from '@/components/store/product-details'

async function getProduct(id: string) {
  const product = await db.product.findUnique({
    where: { id, isArchived: false },
    include: {
      images: true,
      category: true,
    },
  })

  return product
}

async function getRelatedProducts(categoryId: string, currentProductId: string) {
  return await db.product.findMany({
    where: {
      categoryId,
      isArchived: false,
      id: { not: currentProductId },
    },
    include: {
      images: true,
      category: true,
    },
    take: 4,
  })
}

export default async function ProductPage({
  params,
}: {
  params: { productId: string }
}) {
  const product = await getProduct(params.productId)

  if (!product) {
    notFound()
  }

  const relatedProducts = await getRelatedProducts(product.categoryId, product.id)

  return <ProductDetails 
    product={{
      ...product,
      price: product.price.toNumber()
    }} 
    relatedProducts={relatedProducts.map(p => ({
      ...p,
      price: p.price.toNumber()
    }))} 
  />
}
