import { useParams, Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { MenuItem } from '@/types/database'
import { useCart } from '@/contexts/CartContext'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
} from '@/components/ui/card'
import { formatPrice, cn } from '@/lib/utils'
import { ArrowLeft, Minus, Plus, ShoppingCart, Leaf, Clock, Flame, Star } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export default function MenuItemDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addItem, items } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState('')

  const { data: item, isLoading, error } = useQuery({
    queryKey: ['menu-item', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*, category:categories(*)')
        .eq('id', id)
        .single()
      if (error) throw error
      return data as MenuItem
    },
    enabled: !!id,
  })

  const { data: relatedItems } = useQuery({
    queryKey: ['related-menu-items', item?.category_id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*, category:categories(*)')
        .eq('category_id', item!.category_id)
        .neq('id', id)
        .eq('is_available', true)
        .limit(4)
      if (error) throw error
      return data as MenuItem[]
    },
    enabled: !!item?.category_id,
  })

  const handleAddToCart = () => {
    if (!item) return
    addItem(item, quantity, notes || undefined)
    toast.success(`Added ${quantity}x ${item.name} to cart`)
    navigate('/cart')
  }

  const inCart = items.find(i => i.menuItem.id === id)

  if (isLoading) {
    return (
      <div className="container px-4 py-8">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-32 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-square bg-muted rounded-xl" />
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/4" />
              <div className="h-6 bg-muted rounded w-full" />
              <div className="h-6 bg-muted rounded w-full" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !item) {
    return (
      <div className="container px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Item not found</h2>
        <p className="text-muted-foreground mb-8">
          This menu item doesn't exist or has been removed.
        </p>
        <Button asChild>
          <Link to="/menu">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Menu
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container px-4 py-8">
      <Button
        variant="ghost"
        className="mb-6"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <UtensilsIcon className="h-24 w-24 text-muted-foreground/20" />
            </div>
          )}
          {item.is_featured && (
            <Badge className="absolute top-4 left-4 bg-primary px-4 py-1">
              <Star className="w-3 h-3 mr-1" />
              Featured
            </Badge>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            {item.category && (
              <Badge variant="outline">{item.category.name}</Badge>
            )}
            {item.dietary_tags?.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className={cn(
                  tag === 'vegetarian' && 'bg-green-500/90 text-white',
                  tag === 'vegan' && 'bg-green-600/90 text-white',
                  tag === 'gluten-free' && 'bg-amber-500/90 text-white'
                )}
              >
                {tag === 'vegetarian' && <Leaf className="w-3 h-3 mr-1" />}
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-2">{item.name}</h1>

          <p className="text-3xl font-bold text-primary mb-4">
            {formatPrice(item.price)}
          </p>

          {item.description && (
            <p className="text-lg text-muted-foreground mb-6">
              {item.description}
            </p>
          )}

          {/* Info */}
          <div className="flex flex-wrap gap-6 mb-6">
            {item.preparation_time_minutes && (
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{item.preparation_time_minutes} min prep time</span>
              </div>
            )}
            {item.calories && (
              <div className="flex items-center gap-2 text-sm">
                <Flame className="h-4 w-4 text-muted-foreground" />
                <span>{item.calories} calories</span>
              </div>
            )}
          </div>

          {item.allergens && item.allergens.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold mb-2">Allergens</h3>
              <p className="text-sm text-muted-foreground">
                {item.allergens.join(', ')}
              </p>
            </div>
          )}

          <div className="border-t pt-6 mt-auto space-y-6">
            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="font-semibold">Quantity:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Special instructions */}
            <div>
              <Label htmlFor="notes">Special Instructions</Label>
              <Textarea
                id="notes"
                placeholder="Any special requests? E.g., extra sauce, no onions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2"
              />
            </div>

            {/* Add to cart */}
            <div className="flex gap-4">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - {formatPrice(Number(item.price) * quantity)}
              </Button>
            </div>

            {inCart && (
              <p className="text-sm text-center text-muted-foreground">
                You already have {inCart.quantity}x in your cart
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related Items */}
      {relatedItems && relatedItems.length > 0 && (
        <div className="mt-16 border-t pt-12">
          <h2 className="text-2xl font-bold mb-6">More from {item.category?.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedItems.map((relatedItem) => (
              <Link key={relatedItem.id} to={`/menu/${relatedItem.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-all group">
                  <div className="aspect-video relative overflow-hidden">
                    {relatedItem.image_url ? (
                      <img
                        src={relatedItem.image_url}
                        alt={relatedItem.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <UtensilsIcon className="h-8 w-8 text-muted-foreground/20" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                      {relatedItem.name}
                    </h3>
                    <p className="text-sm font-bold text-primary">
                      {formatPrice(relatedItem.price)}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function UtensilsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  )
}
