import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { MenuItem, Category } from '@/types/database'
import { useCart } from '@/contexts/CartContext'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatPrice, cn } from '@/lib/utils'
import { Search, SlidersHorizontal, Leaf, X, ShoppingCart, Plus } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState('name')
  const [showFilters, setShowFilters] = useState(false)
  const { addItem, items: cartItems } = useCart()

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order')
      if (error) throw error
      return data as Category[]
    },
  })

  const { data: menuItems, isLoading } = useQuery({
    queryKey: ['menu-items', selectedCategory],
    queryFn: async () => {
      let query = supabase
        .from('menu_items')
        .select('*, category:categories(*)')
        .eq('is_available', true)
        .order('display_order')

      if (selectedCategory && selectedCategory !== 'all') {
        query = query.eq('category_id', selectedCategory)
      }

      const { data, error } = await query
      if (error) throw error
      return data as MenuItem[]
    },
  })

  const filteredItems = useMemo(() => {
    if (!menuItems) return []

    let filtered = menuItems

    if (search) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchLower) ||
          item.description?.toLowerCase().includes(searchLower)
      )
    }

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return Number(a.price) - Number(b.price)
        case 'price-high':
          return Number(b.price) - Number(a.price)
        case 'featured':
          return Number(b.is_featured) - Number(a.is_featured)
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [menuItems, search, sortBy])

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value)
    if (value === 'all') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', value)
    }
    setSearchParams(searchParams)
  }

  const handleAddToCart = (item: MenuItem) => {
    addItem(item, 1)
  }

  const isInCart = (itemId: string) => {
    return cartItems.some((item) => item.menuItem.id === itemId)
  }

  return (
    <div className="container px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Our Menu</h1>
        <p className="text-muted-foreground">
          Explore our curated selection of dishes, prepared with the finest
          ingredients and culinary expertise.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Category Tabs - Desktop */}
        <div className="hidden lg:block w-64 shrink-0">
          <Card className="sticky top-20">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-4">Categories</h3>
              <nav className="space-y-1">
                <button
                  onClick={() => handleCategoryChange('all')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-md text-sm transition-colors',
                    selectedCategory === 'all'
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                  )}
                >
                  All Items
                </button>
                {categories?.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id.toString())}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-md text-sm transition-colors',
                      selectedCategory === category.id.toString()
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    )}
                  >
                    {category.name}
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="featured">Featured First</SelectItem>
                </SelectContent>
              </Select>

              {/* Mobile filter sheet */}
              <Sheet open={showFilters} onOpenChange={setShowFilters}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="lg:hidden">
                    <SlidersHorizontal className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px]">
                  <SheetHeader>
                    <SheetTitle>Categories</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-2">
                    <button
                      onClick={() => {
                        handleCategoryChange('all')
                        setShowFilters(false)
                      }}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded-md text-sm transition-colors',
                        selectedCategory === 'all'
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      )}
                    >
                      All Items
                    </button>
                    {categories?.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          handleCategoryChange(category.id.toString())
                          setShowFilters(false)
                        }}
                        className={cn(
                          'w-full text-left px-3 py-2 rounded-md text-sm transition-colors',
                          selectedCategory === category.id.toString()
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted'
                        )}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Results count */}
          <div className="text-sm text-muted-foreground mb-6">
            {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'} found
            {search && (
              <span>
                {' '}
                for "{search}"{' '}
                <button
                  onClick={() => setSearch('')}
                  className="text-primary hover:underline"
                >
                  Clear
                </button>
              </span>
            )}
          </div>

          {/* Menu items grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden animate-pulse">
                  <div className="h-48 bg-muted" />
                  <CardContent className="p-4">
                    <div className="h-4 bg-muted rounded mb-2" />
                    <div className="h-3 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No dishes found</p>
              <Button variant="outline" onClick={() => {
                setSearch('')
                handleCategoryChange('all')
              }}>
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <Link
                  key={item.id}
                  to={`/menu/${item.id}`}
                  className="group"
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-48 shrink-0 overflow-hidden">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                          <UtensilsIcon className="h-12 w-12 text-primary/40" />
                        </div>
                      )}
                      {item.is_featured && (
                        <Badge className="absolute top-3 right-3 bg-primary">
                          Featured
                        </Badge>
                      )}
                      {item.dietary_tags && item.dietary_tags.length > 0 && (
                        <div className="absolute top-3 left-3 flex gap-1">
                          {item.dietary_tags.includes('vegetarian') && (
                            <Badge variant="secondary" className="bg-green-500/90 text-white text-xs">
                              <Leaf className="w-3 h-3 mr-1" />
                              Veg
                            </Badge>
                          )}
                          {item.dietary_tags.includes('gluten-free') && (
                            <Badge variant="secondary" className="bg-amber-500/90 text-white text-xs">
                              GF
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        <p className="font-bold text-lg text-primary shrink-0">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                      {item.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
                          {item.description}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        {item.category && (
                          <Badge variant="outline" className="text-xs">
                            {item.category.name}
                          </Badge>
                        )}
                        <Button
                          size="sm"
                          variant={isInCart(item.id) ? 'secondary' : 'default'}
                          onClick={(e) => {
                            e.preventDefault()
                            handleAddToCart(item)
                          }}
                        >
                          {isInCart(item.id) ? (
                            <>
                              <ShoppingCart className="h-4 w-4 mr-1" />
                              Add More
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4 mr-1" />
                              Add
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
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
