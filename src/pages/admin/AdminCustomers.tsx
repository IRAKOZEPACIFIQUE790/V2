import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { Profile } from '@/types/database'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Card, CardContent, CardHeader, CardTitle,
} from '@/components/ui/card'
import { formatDate } from '@/lib/utils'
import { Search, Users, ShoppingBag, DollarSign } from 'lucide-react'

export default function AdminCustomers() {
  const [search, setSearch] = useState('')

  const { data: customers, isLoading } = useQuery({
    queryKey: ['admin-customers'],
    queryFn: async () => {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('is_admin', false)
        .order('created_at', { ascending: false })
      return data as Profile[]
    },
  })

  const { data: customerStats } = useQuery({
    queryKey: ['admin-customer-stats'],
    queryFn: async () => {
      const { data: orders } = await supabase
        .from('orders')
        .select('user_id, total_amount')

      const stats = new Map<string, { orders: number; spent: number }>()
      orders?.forEach((order) => {
        if (order.user_id) {
          const current = stats.get(order.user_id) || { orders: 0, spent: 0 }
          current.orders += 1
          current.spent += Number(order.total_amount)
          stats.set(order.user_id, current)
        }
      })
      return stats
    },
  })

  const filteredCustomers = customers?.filter((customer) => {
    const name = (customer.full_name || '').toLowerCase()
    const email = (customer as any).email?.toLowerCase() || ''
    return name.includes(search.toLowerCase()) || email.includes(search.toLowerCase())
  })

  const totalCustomers = customers?.length || 0
  const totalRevenue = Array.from(customerStats?.values() || []).reduce((sum, s) => sum + s.spent, 0)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Customers</h1>
        <p className="text-muted-foreground">View and manage customer accounts</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Customers</p>
                <p className="text-2xl font-bold">{totalCustomers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">${totalRevenue.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <ShoppingBag className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg. Spend</p>
                <p className="text-2xl font-bold">
                  ${totalCustomers > 0 ? (totalRevenue / totalCustomers).toFixed(2) : '0.00'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 max-w-md"
        />
      </div>

      <div className="rounded-lg border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">Customer</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Phone</th>
                <th className="px-4 py-3 text-left text-sm font-medium">City</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Orders</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Total Spent</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={6} className="text-center py-8">Loading...</td></tr>
              ) : filteredCustomers?.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">No customers found</td></tr>
              ) : (
                filteredCustomers?.map((customer) => {
                  const stats = customerStats?.get(customer.id)
                  return (
                    <tr key={customer.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="px-4 py-3">
                        <p className="font-medium">{customer.full_name || 'No name'}</p>
                        <p className="text-sm text-muted-foreground">{(customer as any).email || 'No email'}</p>
                      </td>
                      <td className="px-4 py-3 text-sm">{customer.phone || '-'}</td>
                      <td className="px-4 py-3 text-sm">{customer.city || '-'}</td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary">{stats?.orders || 0}</Badge>
                      </td>
                      <td className="px-4 py-3 font-medium">
                        ${stats?.spent.toFixed(2) || '0.00'}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {formatDate(customer.created_at)}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
