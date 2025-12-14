import { db } from '@/lib/db'
import ProductForm from '@/components/admin/product-form'

async function getCategories() {
  return await db.category.findMany({
    orderBy: { name: 'asc' },
  })
}

export default async function NewProductPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Create Product</h2>
        <p className="text-muted-foreground">Add a new product to your catalog</p>
      </div>

      <ProductForm categories={categories} />
    </div>
  )
}
