import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { MenuItem } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
} from '@/components/ui/card'
import { formatPrice, cn } from '@/lib/utils'
import { ArrowRight, Clock, Flame, Leaf, Sparkles, Star } from 'lucide-react'

export default function Home() {
  const { data: featuredItems } = useQuery({
    queryKey: ['featured-menu-items'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*, category:categories(*)')
        .eq('is_featured', true)
        .eq('is_available', true)
        .limit(6)
      if (error) throw error
      return data as MenuItem[]
    },
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order')
      if (error) throw error
      return data
    },
  })

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />

        <div className="container relative z-10 px-4 py-20 text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1">
            <Sparkles className="w-3 h-3 mr-1" />
            Premium Dining Experience
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Experience
            <span className="block text-primary">Culinary Excellence</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Indulge in our curated selection of artisanal dishes, prepared with
            premium ingredients and culinary expertise. Every dish tells a story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link to="/menu">
                View Our Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8">
              <Link to="/register">Book a Table</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-y bg-muted/50">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Flame className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Fresh Ingredients</h3>
                <p className="text-sm text-muted-foreground">
                  Locally sourced, organic produce
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Fast Preparation</h3>
                <p className="text-sm text-muted-foreground">
                  Expert chefs, efficient kitchen
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Dietary Options</h3>
                <p className="text-sm text-muted-foreground">
                  Vegetarian, vegan, gluten-free
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-16">
        <div className="container px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Star className="w-3 h-3 mr-1" />
              Chef's Selection
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Dishes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our chef's carefully curated selection of signature dishes, crafted
              to deliver an unforgettable dining experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems?.map((item, index) => (
              <Link
                key={item.id}
                to={`/menu/${item.id}`}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="overflow-hidden group animate-hover-lift h-full">
                  <div className="relative h-48 overflow-hidden">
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
                    {item.dietary_tags && item.dietary_tags.length > 0 && (
                      <div className="absolute top-3 left-3 flex gap-1">
                        {item.dietary_tags.includes('vegetarian') && (
                          <Badge variant="secondary" className="bg-green-500/90 text-white">
                            <Leaf className="w-3 h-3 mr-1" />
                            Veg
                          </Badge>
                        )}
                        {item.dietary_tags.includes('gluten-free') && (
                          <Badge variant="secondary" className="bg-amber-500/90 text-white">
                            GF
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                        {item.category && (
                          <p className="text-xs text-muted-foreground mt-2">
                            {item.category.name}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-primary">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/menu">
                View Full Menu
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/50">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Our Menu
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Browse through our diverse selection of culinary categories,
              each crafted with passion and expertise.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories?.map((category, index) => (
              <Link
                key={category.id}
                to={`/menu?category=${category.id}`}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="p-6 rounded-xl bg-card border hover:border-primary hover:shadow-lg transition-all duration-300 text-center group">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-2xl">{getCategoryEmoji(category.name)}</span>
                  </div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {category.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80" />
            <div className="relative z-10 py-16 px-8 text-center text-primary-foreground">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Order?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Create your account today and start ordering your favorite dishes
                with ease. Track your orders in real-time and earn rewards.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8"
                >
                  <Link to="/register">Create Account</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Link to="/menu">Browse Menu</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function getCategoryEmoji(name: string): string {
  const emojis: Record<string, string> = {
    'Appetizers': '🥗',
    'Main Courses': '🍽️',
    'Pasta & Risotto': '🍝',
    'Seafood': '🦐',
    'Steaks & Grills': '🥩',
    'Salads': '🥬',
    'Desserts': '🍰',
    'Beverages': '☕',
    'Wine & Spirits': '🍷',
  }
  return emojis[name] || '🍴'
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
