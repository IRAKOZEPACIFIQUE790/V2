-- Insert sample menu items with varied categories
INSERT INTO menu_items (name, description, price, category_id, image_url, is_featured, preparation_time_minutes, calories, dietary_tags) VALUES
-- Appetizers (category_id = 1)
('Truffle Arancini', 'Crispy risotto balls with black truffle aioli', 14.00, 1, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', true, 15, 320, ARRAY['vegetarian']),
('Tuna Tartare', 'Fresh tuna with avocado, sesame, and wonton crisps', 18.00, 1, 'https://images.pexels.com/photos/162648/pexels-photo-162648.jpeg?auto=compress&cs=tinysrgb&w=400', true, 10, 280, ARRAY['gluten-free']),
('Burrata Caprese', 'Creamy burrata with heirloom tomatoes and basil', 16.00, 1, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 5, 350, ARRAY['vegetarian', 'gluten-free']),
('Crispy Calamari', 'Lightly fried calamari with marinara sauce', 15.00, 1, 'https://images.pexels.com/photos/162648/pexels-photo-162648.jpeg?auto=compress&cs=tinysrgb&w=400', false, 12, 420, ARRAY[]::TEXT[]),

-- Main Courses (category_id = 2)
('Osso Buco', 'Braised veal shanks with gremolata and saffron risotto', 42.00, 2, 'https://images.pexels.com/photos/1546845/pexels-photo-1546845.jpeg?auto=compress&cs=tinysrgb&w=400', true, 45, 650, ARRAY['gluten-free']),
('Herb-Crusted Lamb Rack', 'New Zealand lamb with rosemary jus', 48.00, 2, 'https://images.pexels.com/photos/2232433/pexels-photo-2232433.jpeg?auto=compress&cs=tinysrgb&w=400', true, 35, 580, ARRAY['gluten-free']),
('Duck Breast', 'Pan-seared duck with cherry reduction', 38.00, 2, 'https://images.pexels.com/photos/1546845/pexels-photo-1546845.jpeg?auto=compress&cs=tinysrgb&w=400', false, 30, 520, ARRAY['gluten-free']),
('Stuffed Chicken', 'Chicken breast with spinach and brie stuffing', 28.00, 2, 'https://images.pexels.com/photos/2688836/pexels-photo-2688836.jpeg?auto=compress&cs=tinysrgb&w=400', false, 25, 450, ARRAY[]::TEXT[]),

-- Pasta & Risotto (category_id = 3)
('Lobster Linguine', 'Fresh Maine lobster in creamy tomato sauce', 44.00, 3, 'https://images.pexels.com/photos/162648/pexels-photo-162648.jpeg?auto=compress&cs=tinysrgb&w=400', true, 25, 620, ARRAY[]::TEXT[]),
('Truffle Tagliatelle', 'Fresh pasta with black truffle and parmesan', 32.00, 3, 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=400', true, 20, 540, ARRAY['vegetarian']),
('Mushroom Risotto', 'Arborio rice with wild mushrooms and truffle oil', 26.00, 3, 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=400', false, 30, 480, ARRAY['vegetarian', 'gluten-free']),
('Carbonara', 'Classic Roman pasta with guanciale and egg', 22.00, 3, 'https://images.pexels.com/photos/1509302/pexels-photo-1509302.jpeg?auto=compress&cs=tinysrgb&w=400', false, 15, 560, ARRAY[]::TEXT[]),

-- Seafood (category_id = 4)
('Pan-Seared Scallops', 'Diver scallops with pea puree and bacon', 46.00, 4, 'https://images.pexels.com/photos/162648/pexels-photo-162648.jpeg?auto=compress&cs=tinysrgb&w=400', true, 15, 320, ARRAY['gluten-free']),
('Grilled Branzino', 'Mediterranean sea bass with herb butter', 38.00, 4, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', true, 20, 340, ARRAY['gluten-free']),
('Jumbo Prawns', 'Garlic butter grilled prawns', 36.00, 4, 'https://images.pexels.com/photos/162648/pexels-photo-162648.jpeg?auto=compress&cs=tinysrgb&w=400', false, 12, 280, ARRAY['gluten-free']),

-- Steaks & Grills (category_id = 5)
('Wagyu Ribeye', 'A5 Japanese Wagyu 12oz with truffle butter', 98.00, 5, 'https://images.pexels.com/photos/2232433/pexels-photo-2232433.jpeg?auto=compress&cs=tinysrgb&w=400', true, 25, 750, ARRAY['gluten-free']),
('Prime Filet Mignon', '8oz center-cut filet with red wine reduction', 52.00, 5, 'https://images.pexels.com/photos/2232433/pexels-photo-2232433.jpeg?auto=compress&cs=tinysrgb&w=400', true, 20, 480, ARRAY['gluten-free']),
('Bone-In Ribeye', '16oz prime ribeye with herb crust', 58.00, 5, 'https://images.pexels.com/photos/2232433/pexels-photo-2232433.jpeg?auto=compress&cs=tinysrgb&w=400', false, 25, 820, ARRAY['gluten-free']),
('New York Strip', '12oz prime strip steak', 44.00, 5, 'https://images.pexels.com/photos/2232433/pexels-photo-2232433.jpeg?auto=compress&cs=tinysrgb&w=400', false, 20, 560, ARRAY['gluten-free']),

-- Salads (category_id = 6)
('Caesar Salad', 'Romaine hearts with house-made dressing and parmesan', 14.00, 6, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 8, 280, ARRAY['vegetarian']),
('Garden Salad', 'Mixed greens with seasonal vegetables', 12.00, 6, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 5, 180, ARRAY['vegan', 'gluten-free']),
('Beet & Goat Cheese Salad', 'Roasted beets with arugula and honey walnuts', 16.00, 6, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 8, 320, ARRAY['vegetarian', 'gluten-free']),

-- Desserts (category_id = 7)
('Tiramisu', 'Classic Italian coffee-flavored dessert', 14.00, 7, 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=400', true, 5, 420, ARRAY['vegetarian']),
('Chocolate Lava Cake', 'Warm chocolate cake with molten center', 16.00, 7, 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=400', true, 12, 480, ARRAY['vegetarian']),
('Crème Brûlée', 'Vanilla custard with caramelized sugar', 12.00, 7, 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=400', false, 5, 350, ARRAY['vegetarian', 'gluten-free']),
('Gelato Trio', 'Three scoops of house-made Italian gelato', 10.00, 7, 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=400', false, 3, 280, ARRAY['vegetarian', 'gluten-free']),

-- Beverages (category_id = 8)
('Fresh Squeezed Juice', 'Orange, grapefruit, or seasonal blend', 8.00, 8, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 2, 120, ARRAY['vegan', 'gluten-free']),
('Italian Espresso', 'Double shot of premium espresso', 4.00, 8, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 2, 10, ARRAY['vegan', 'gluten-free']),
('Cappuccino', 'Espresso with steamed milk foam', 5.00, 8, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 3, 80, ARRAY['vegetarian']),

-- Wine & Spirits (category_id = 9)
('House Red Wine', 'Italian Chianti Classico, glass', 14.00, 9, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 1, 125, ARRAY['vegan']),
('House White Wine', 'Pinot Grigio from Veneto, glass', 12.00, 9, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 1, 120, ARRAY['vegan']),
('Prosecco', 'Italian sparkling wine, glass', 13.00, 9, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', false, 1, 120, ARRAY['vegan']);
