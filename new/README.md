# Kurtos Next.js Website

A modern, responsive Next.js website for Kurtos bakery featuring interactive design, animations, and mobile-friendly layout built with TypeScript and Tailwind CSS.

## 🚀 Features

### ⚡ Modern Technology Stack

- **Next.js 14** - Latest React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Professional animations
- **React Intersection Observer** - Scroll-triggered animations

### 🎨 Design & User Experience

- **Custom Color Palette**:
  - Primary: `#f49168` (Warm orange)
  - Secondary: `#805334` (Rich brown)
  - Background: `#ffffff` (Clean white)
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Framer Motion powered interactions
- **Professional Typography** - Google Fonts (Playfair Display & Inter)

### 🔄 Interactive Features

- Smooth scrolling navigation
- Mobile hamburger menu with animations
- Menu category filtering
- Add to cart functionality with notifications
- Image gallery with modal view
- Contact form with validation
- Hover effects and micro-interactions
- Real-time notifications system

### 📱 Responsive Components

- **Navbar** - Sticky navigation with scroll effects
- **Hero** - Animated pastry showcase
- **About** - Company information with features
- **Menu** - Filterable items with pricing
- **Gallery** - Image showcase with modal
- **Contact** - Contact form and information
- **Footer** - Complete site footer with social links

## 🛠 Installation & Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Quick Start

1. **Navigate to the project directory:**

   ```bash
   cd kurtos/new
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📁 Project Structure

```
kurtos/new/
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles & Tailwind
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   └── components/
│       ├── Navbar.tsx      # Navigation component
│       ├── Hero.tsx        # Hero section
│       ├── About.tsx       # About section
│       ├── Menu.tsx        # Menu with filtering
│       ├── Gallery.tsx     # Image gallery
│       ├── Contact.tsx     # Contact form
│       ├── Footer.tsx      # Site footer
│       └── Notification.tsx # Toast notifications
├── public/                 # Static assets
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── tsconfig.json         # TypeScript configuration
```

## 🎨 Customization

### Colors

Update the color palette in `tailwind.config.js`:

```javascript
colors: {
  primary: '#f49168',      // Your primary brand color
  secondary: '#805334',    // Your secondary brand color
  background: '#ffffff',   // Background color
  // ... add more colors
}
```

### Menu Items

Edit the menu items in `src/components/Menu.tsx`:

```typescript
const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Your Item Name',
    description: 'Item description',
    price: 350,
    category: 'chimney',
    bgGradient: 'from-amber-400 to-orange-500',
  },
  // ... add more items
];
```

### Content

- Update company information in `About.tsx`
- Modify contact details in `Contact.tsx`
- Change hero content in `Hero.tsx`

## 🖼 Adding Images

1. Place images in the `public` folder
2. Update image references in components
3. Use Next.js `Image` component for optimization:

```typescript
import Image from 'next/image';

<Image src='/your-image.jpg' alt='Description' width={300} height={200} />;
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms

```bash
npm run build    # Build the project
npm run start    # Start production server
```

## 📱 Mobile Optimization

- Responsive breakpoints configured
- Touch-friendly interactions
- Mobile navigation menu
- Optimized animations for mobile

## ⚡ Performance Features

- Next.js automatic code splitting
- Image optimization
- CSS optimization with Tailwind
- TypeScript for better development
- Intersection Observer for scroll animations

## 🔧 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 📞 Support

For customization help or issues:

1. Check the component documentation
2. Review Tailwind CSS docs for styling
3. Check Framer Motion docs for animations
4. Review Next.js documentation

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
