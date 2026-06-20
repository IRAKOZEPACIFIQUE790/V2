import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { Order } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils'
import { ArrowLeft, Package, MapPin, Phone, Clock, Mail, Calendar } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

const orderStages = [
  { key: 'pending', label: 'Order Placed', icon: Package },
  { key: 'confirmed', label: 'Confirmed', icon: Package },
  { key: 'preparing', label: 'Preparing', icon: Package },
  { key: 'ready', label: 'Ready', icon: Package },
  { key: 'delivered', label: 'Delivered', icon: Package },
]

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>()

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select(`*, order_items(*, menu_item:menu_items(*))`)
        .eq('id', id)
        .single()
      if (error) throw error
      return data as Order & { order_items: any[] }
    },
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="container px-4 py-8">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-32 mb-8" />
          <div className="h-48 bg-muted rounded-lg" />
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <Button asChild>
          <Link to="/orders">Back to Orders</Link>
        </Button>
      </div>
    )
  }

  const currentStageIndex = orderStages.findIndex((s) => s.key === order.status)
  const progress = order.status === 'cancelled' ? 0 : Math.max(0, ((currentStageIndex + 1) / orderStages.length) * 100)

  return (
    <div className="container px-4 py-8">
      <Button variant="ghost" className="mb-6" asChild>
        <Link to="/orders">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Orders
        </Link>
      </Button>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Order #{order.id.slice(0, 8).toUpperCase()}
          </h1>
          <p className="text-muted-foreground">{formatDate(order.created_at)}</p>
        </div>
        <Badge className={`${getStatusColor(order.status)} border px-4 py-1 text-base`}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </Badge>
      </div>

      {/* Progress Tracker */}
      {order.status !== 'cancelled' && (
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Progress value={progress} className="h-2 mb-8" />
              <div className="flex justify-between">
                {orderStages.map((stage, index) => {
                  const Icon = stage.icon
                  const isCompleted = index <= currentStageIndex
                  const isCurrent = index === currentStageIndex
                  return (
                    <div
                      key={stage.key}
                      className="flex flex-col items-center text-center"
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
                          isCompleted
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        } ${isCurrent ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`text-xs ${
                          isCompleted ? 'font-medium' : 'text-muted-foreground'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.order_items?.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      {item.menu_item?.image_url ? (
                        <img
                          src={item.menu_item.image_url}
                          alt={item.menu_item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Package className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.menu_item?.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} x {formatPrice(item.unit_price)}
                      </p>
                      {item.notes && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Note: {item.notes}
                        </p>
                      )}
                    </div>
                    <p className="font-semibold">{formatPrice(item.subtotal)}</p>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>
                    {formatPrice(
                      order.order_items?.reduce(
                        (sum, item) => sum + Number(item.subtotal),
                        0
                      ) || 0
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (10%)</span>
                  <span>
                    {formatPrice(
                      (order.order_items?.reduce(
                        (sum, item) => sum + Number(item.subtotal),
                        0
                      ) || 0) * 0.1
                    )}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(order.total_amount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Delivery Info */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">
                    {order.delivery_address || 'Not specified'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">
                    {order.delivery_phone || 'Not specified'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Order Date</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(order.created_at)}
                  </p>
                </div>
              </div>

              {order.estimated_ready_time && (
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Estimated Ready</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(order.estimated_ready_time)}
                    </p>
                  </div>
                </div>
              )}

              {order.notes && (
                <>
                  <Separator />
                  <div>
                    <p className="font-medium mb-1">Order Notes</p>
                    <p className="text-sm text-muted-foreground">{order.notes}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
