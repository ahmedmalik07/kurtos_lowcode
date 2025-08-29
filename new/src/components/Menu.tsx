'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: 'chimney' | 'breakfast' | 'sandwiches' | 'beverages' | 'shakes' | 'specials'
  image: string
  sizes?: { regular?: number; large?: number }
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const menuItems: MenuItem[] = [
    // Chimney Cakes & Specials
    {
      id: 1,
      name: 'Cinnamon & Sugar Chimney',
      description: 'Traditional chimney cake with cinnamon and sugar coating',
      price: 350,
      category: 'chimney',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 2,
      name: 'Sugar/Glazed Chimney',
      description: 'Classic chimney cake with sweet glaze',
      price: 350,
      category: 'chimney',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 3,
      name: 'Red Velvet Chimney',
      description: 'Rich red velvet flavored chimney cake',
      price: 350,
      category: 'chimney',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 4,
      name: 'Brownie Chimney',
      description: 'Chocolate brownie flavored chimney cake',
      price: 350,
      category: 'chimney',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 5,
      name: 'Ice Cream',
      description: 'Creamy vanilla ice cream',
      price: 300,
      category: 'specials',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 6,
      name: 'Ice Cream + Brownie',
      description: 'Vanilla ice cream with brownie pieces',
      price: 450,
      category: 'specials',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 7,
      name: 'Brownie Melt with Ice Cream',
      description: 'Warm brownie topped with vanilla ice cream',
      price: 795,
      category: 'specials',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop&crop=center'
    },
    // Breakfast Items
    {
      id: 8,
      name: 'Kurtos Special English Breakfast',
      description: 'A hearty spread of scrambled eggs, savory sausages, fresh garden salad, fruit yogurt, crispy hash browns, baked beans, and caramelized cinnamon toast',
      price: 1650,
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 9,
      name: 'Scrambled Eggs',
      description: 'Soft, fluffy scrambled eggs served over toast, accompanied by a fresh seasonal salad',
      price: 1050,
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 10,
      name: 'Spanish Omelette',
      description: 'A vibrant medley of vegetables, sun-dried tomatoes, mushrooms, and fresh herbs, perfectly seasoned and cooked to perfection',
      price: 950,
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 11,
      name: 'Chicken and Mushroom Omelette',
      description: 'Tender grilled chicken and sautéed mushrooms folded into fluffy eggs, served with bread and oreganum',
      price: 950,
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 12,
      name: 'Chicken and Cheese Omelette',
      description: 'Grilled chicken with creamy mozzarella cheese, complemented by light from salad and warm bread',
      price: 1050,
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 13,
      name: 'Shakshuka',
      description: 'A rich tomato, onion, and spice sauce with eggs poached to perfection—warm, hearty, and full of flavor',
      price: 750,
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop&crop=center'
    },
    // Sandwiches
    {
      id: 14,
      name: 'Club Sandwich',
      description: 'A classic layered sandwich with grilled chicken, egg, fresh greens, avocado spread, and tomato, served with crispy fries and a garden salad',
      price: 1125,
      category: 'sandwiches',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 15,
      name: 'Beef, Onion & Green Chilli',
      description: 'A robust combination of spiced beef with caramelized onions, sharp cheddar, sun-dried tomatoes, sweet red onions, and fiery jalapeños on fresh bread',
      price: 1275,
      category: 'sandwiches',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 16,
      name: 'Spicy Tandoori Chicken Sandwich',
      description: 'Smoky tandoori chicken with red onion sauce, creamy mayonnaise, fresh lettuce, and tomatoes, creating an amazing burst of flavor',
      price: 1195,
      category: 'sandwiches',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 17,
      name: 'Grilled Tarragon Lime Chicken Sandwich',
      description: 'A zesty fusion of tarragon lime marinated chicken, green pesto mayonnaise, sun-dried tomatoes, and fragrant fresh basil',
      price: 1195,
      category: 'sandwiches',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 18,
      name: 'Curry Egg Sandwich',
      description: 'Creamy curry-spiced egg salad with fresh herbs',
      price: 450,
      category: 'sandwiches',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 19,
      name: 'Chicken Mexican Sandwich',
      description: 'Spiced chicken with Mexican seasoning and peppers',
      price: 550,
      category: 'sandwiches',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 20,
      name: 'Beef Pickle Sandwich',
      description: 'Seasoned beef with tangy pickle and fresh herbs',
      price: 625,
      category: 'sandwiches',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center'
    },
    // Beverages
    {
      id: 21,
      name: 'Espresso',
      description: 'Rich and bold Italian espresso',
      price: 475,
      sizes: { regular: 475, large: 575 },
      category: 'beverages',
      image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 22,
      name: 'Cappuccino',
      description: 'Espresso with steamed milk foam',
      price: 720,
      sizes: { regular: 720, large: 820 },
      category: 'beverages',
      image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 23,
      name: 'Café Latte',
      description: 'Smooth espresso with steamed milk',
      price: 720,
      sizes: { regular: 720, large: 820 },
      category: 'beverages',
      image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 24,
      name: 'Mocha Latte',
      description: 'Chocolate and coffee combination',
      price: 475,
      sizes: { regular: 475, large: 575 },
      category: 'beverages',
      image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 25,
      name: 'Hot Chocolate',
      description: 'Rich and creamy hot chocolate',
      price: 650,
      sizes: { regular: 650, large: 750 },
      category: 'beverages',
      image: 'https://images.unsplash.com/photo-1542990253-0b8c8be9451a?w=400&h=400&fit=crop&crop=center'
    },
    // Shakes
    {
      id: 26,
      name: 'Cookie Shake',
      description: 'Creamy shake with cookie pieces',
      price: 850,
      sizes: { regular: 850, large: 950 },
      category: 'shakes',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 27,
      name: 'Classic Vanilla Shake',
      description: 'Traditional vanilla milkshake',
      price: 850,
      sizes: { regular: 850, large: 950 },
      category: 'shakes',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 28,
      name: 'Nutella Shake',
      description: 'Rich Nutella flavored shake',
      price: 850,
      sizes: { regular: 850, large: 950 },
      category: 'shakes',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 29,
      name: 'Brownie Shake',
      description: 'Chocolate brownie milkshake',
      price: 850,
      sizes: { regular: 850, large: 950 },
      category: 'shakes',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop&crop=center'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'chimney', name: 'Chimney Cakes' },
    { id: 'breakfast', name: 'Breakfast' },
    { id: 'sandwiches', name: 'Sandwiches' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'shakes', name: 'Shakes' },
    { id: 'specials', name: 'Specials' }
  ]

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  const orderViaWhatsApp = (item: MenuItem) => {
    const phoneNumber = '923193608483' // Pakistan WhatsApp number format
    const message = `Hi! I would like to order:
    
🍰 ${item.name}
💰 Price: Rs. ${item.price}
📝 Description: ${item.description}

Please confirm availability and delivery details. Thank you!`
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const createRipple = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget
    const ripple = document.createElement('span')
    const rect = card.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = event.clientX - rect.left - size / 2
    const y = event.clientY - rect.top - size / 2

    ripple.className = 'ripple'
    ripple.style.width = ripple.style.height = size + 'px'
    ripple.style.left = x + 'px'
    ripple.style.top = y + 'px'

    card.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 600)
  }

  return (
    <section id="menu" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-secondary mb-4 relative inline-block">
            Our Menu
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-2 left-0 h-1 gradient-primary rounded-full"
            />
          </h2>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'gradient-primary text-white shadow-custom'
                  : 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              layout
              className="bg-white rounded-2xl overflow-hidden shadow-custom hover:shadow-custom-hover transition-all duration-300 group relative cursor-pointer"
              onClick={createRipple}
              whileHover={{ y: -5 }}
            >
              {/* Menu Item Image */}
              <div className="h-48 bg-gradient-to-br from-[#f49168] to-[#805334] relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-black/20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.1 }}
                />
                
                {/* Order via WhatsApp Button */}
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation()
                    orderViaWhatsApp(item)
                  }}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-secondary opacity-0 group-hover:opacity-100 transition-all duration-300"
                  whileHover={{ scale: 1.1, backgroundColor: '#f49168', color: '#fff' }}
                  whileTap={{ scale: 0.9 }}
                >
                  <i className="fab fa-whatsapp"></i>
                </motion.button>
              </div>

              {/* Menu Item Content */}
              <div className="p-6">
                <h3 className="font-semibold text-xl text-text-dark mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-text-light text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
                <motion.div
                  className="text-2xl font-bold text-primary"
                  whileHover={{ scale: 1.1 }}
                >
                  Rs. {item.price}
                </motion.div>
              </div>

              {/* Hover Effect Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                whileHover={{ translateX: '200%' }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Menu
