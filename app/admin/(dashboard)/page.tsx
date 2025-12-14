import { db } from '@/lib/db'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, ShoppingCart, DollarSign, FolderTree } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

async function getStats() {
  const [productsCount, ordersCount, categoriesCount, orders] = await Promise.all([
    db.product.count(),
    db.order.count(),
    db.category.count(),
    db.order.findMany({
      where: {
        status: {
          not: 'CANCELLED',
        },
      },
      select: { total: true },
    }),
  ])

  const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total), 0)

  return {
    productsCount,
    ordersCount,
    categoriesCount,
    totalRevenue,
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    {
      title: 'Total Revenue',
      value: formatPrice(stats.totalRevenue),
      icon: DollarSign,
      description: 'Total sales revenue',
    },
    {
      title: 'Orders',
      value: stats.ordersCount.toString(),
      icon: ShoppingCart,
      description: 'Total orders placed',
    },
    {
      title: 'Products',
      value: stats.productsCount.toString(),
      icon: Package,
      description: 'Products in catalog',
    },
    {
      title: 'Categories',
      value: stats.categoriesCount.toString(),
      icon: FolderTree,
      description: 'Product categories',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Overview of your store performance</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <card.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <a
            href="/admin/products/new"
            className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-center"
          >
            <Package className="h-8 w-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
            <h3 className="font-semibold dark:text-white">Add Product</h3>
            <p className="text-sm text-muted-foreground">Create a new product</p>
          </a>
          <a
            href="/admin/categories"
            className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-center"
          >
            <FolderTree className="h-8 w-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
            <h3 className="font-semibold dark:text-white">Manage Categories</h3>
            <p className="text-sm text-muted-foreground">Organize products</p>
          </a>
          <a
            href="/admin/orders"
            className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-center"
          >
            <ShoppingCart className="h-8 w-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
            <h3 className="font-semibold dark:text-white">View Orders</h3>
            <p className="text-sm text-muted-foreground">Manage customer orders</p>
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
