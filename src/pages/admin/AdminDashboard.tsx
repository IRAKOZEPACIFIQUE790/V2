import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/utils'
import { Package, Users, UtensilsCrossed, DollarSign, TrendingUp, Clock, CircleAlert as AlertCircle } from 'lucide-react'

export default function AdminDashboard() {
  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const [menuItems, orders, customers, todayOrders, pendingOrders] = await Promise.all([
        supabase.from('menu_items').select('id', { count: 'exact', head: true }),
        supabase.from('orders').select('total_amount, created_at', { count: 'exact' }),
        supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('is_admin', false),
        supabase.from('orders').select('total_amount').gte('created_at', new Date(new Date().setHours(0, 0, 0, 0)).toISOString()),
        supabase.from('orders').select('id, total_amount, created_at', { count: 'exact' }).eq('status', 'pending'),
      ])

      const totalRevenue = orders.data?.reduce((sum, o) => sum + Number(o.total_amount), 0) || 0
      const todayRevenue = todayOrders.data?.reduce((sum, o) => sum + Number(o.total_amount), 0) || 0
      const pendingRevenue = pendingOrders.data?.reduce((sum, o) => sum + Number(o.total_amount), 0) || 0

      return {
        menuItems: menuItems.count || 0,
        orders: orders.count || 0,
        customers: customers.count || 0,
        totalRevenue,
        todayRevenue,
        todayOrdersCount: todayOrders.data?.length || 0,
        pendingOrders: pendingOrders.count || 0,
        pendingRevenue,
        recentOrders: pendingOrders.data?.slice(0, 5) || [],
      }
    },
  })

  const { data: recentOrders } = useQuery({
    queryKey: ['admin-recent-orders'],
    queryFn: async () => {
      const { data } = await supabase
        .from('orders')
        .select(`id, status, total_amount, created_at, profiles:profiles!user_id(full_name)`)
        .order('created_at', { ascending: false })
        .limit(5)
      return data
    },
  })

  const statCards = [
    {
      title: 'Total Revenue',
      value: formatPrice(stats?.totalRevenue || 0),
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: "Today's Revenue",
      value: formatPrice(stats?.todayRevenue || 0),
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Total Orders',
      value: stats?.orders || 0,
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: "Today's Orders",
      value: stats?.todayOrdersCount || 0,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Pending Orders',
      value: stats?.pendingOrders || 0,
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      title: 'Total Customers',
      value: stats?.customers || 0,
      icon: Users,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
    },
    {
      title: 'Menu Items',
      value: stats?.menuItems || 0,
      icon: UtensilsCrossed,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your restaurant management dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders from customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders?.map((order: any) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium">#{order.id.slice(0, 8).toUpperCase()}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.profiles?.full_name || 'Guest'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatPrice(order.total_amount)}</p>
                    <Badge variant={order.status === 'pending' ? 'destructive' : 'secondary'}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
              {(!recentOrders || recentOrders.length === 0) && (
                <p className="text-center text-muted-foreground py-4">No orders yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="/admin/menu"
                className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-center"
              >
                <UtensilsCrossed className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-medium">Manage Menu</p>
              </a>
              <a
                href="/admin/orders"
                className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-center relative"
              >
                <Package className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-medium">View Orders</p>
                {(stats?.pendingOrders || 0) > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                    {stats?.pendingOrders}
                  </span>
                )}
              </a>
              <a
                href="/admin/customers"
                className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-center"
              >
                <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-medium">View Customers</p>
              </a>
              <a
                href="/admin/settings"
                className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-center"
              >
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-medium">Settings</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
