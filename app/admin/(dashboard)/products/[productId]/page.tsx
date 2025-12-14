import { db } from '@/lib/db'
import { notFound } from 'next/navigation'
import ProductForm from '@/components/admin/product-form'

async function getProduct(id: string) {
  const product = await db.product.findUnique({
    where: { id },
    include: { images: true },
  })

  return product
}

async function getCategories() {
  return await db.category.findMany({
    orderBy: { name: 'asc' },
  })
}

export default async function EditProductPage({
  params,
}: {
  params: { productId: string }
}) {
  const [product, categories] = await Promise.all([
    getProduct(params.productId),
    getCategories(),
  ])

  if (!product) {
    notFound()
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Edit Product</h2>
        <p className="text-muted-foreground">Update product information</p>
      </div>

      <ProductForm 
        initialData={product ? {
          ...product,
          price: parseFloat(product.price.toString())
        } : null} 
        categories={categories} 
      />
    </div>
  )
}
