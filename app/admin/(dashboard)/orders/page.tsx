import { db } from '@/lib/db'
import OrdersClient from '@/components/admin/orders-client'

async function getOrders() {
  const orders = await db.order.findMany({
    include: {
      user: true,
      orderItems: {
        include: {
          product: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return orders
}

export default async function OrdersPage() {
  const orders = await getOrders()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Orders</h2>
        <p className="text-muted-foreground">Manage customer orders</p>
      </div>

      <OrdersClient orders={orders.map(order => ({
        ...order,
        total: order.total.toNumber(),
        orderItems: order.orderItems.map(item => ({
          ...item,
          price: item.price.toNumber()
        }))
      }))} />
    </div>
  )
}
