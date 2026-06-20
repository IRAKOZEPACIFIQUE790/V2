export interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  address: string | null
  city: string | null
  postal_code: string | null
  is_admin: boolean
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Category {
  id: number
  name: string
  description: string | null
  image_url: string | null
  display_order: number
  created_at: string
  updated_at: string
}

export interface MenuItem {
  id: string
  name: string
  description: string | null
  price: string
  category_id: number | null
  image_url: string | null
  is_available: boolean
  is_featured: boolean
  preparation_time_minutes: number | null
  calories: number | null
  allergens: string[] | null
  dietary_tags: string[] | null
  display_order: number
  created_at: string
  updated_at: string
  category?: Category
}

export interface Order {
  id: string
  user_id: string | null
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
  total_amount: string
  delivery_address: string | null
  delivery_phone: string | null
  notes: string | null
  estimated_ready_time: string | null
  created_at: string
  updated_at: string
  user?: Profile
  order_items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  menu_item_id: string | null
  quantity: number
  unit_price: string
  subtotal: string
  notes: string | null
  created_at: string
  menu_item?: MenuItem
}

export type Insertable<T> = Omit<T, 'id' | 'created_at' | 'updated_at'>
export type Updatable<T> = Partial<Omit<T, 'id' | 'created_at' | 'updated_at'>>
