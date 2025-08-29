# Kurtos - Chimney Cakes & Pastries Website

A modern, responsive website for Kurtos bakery featuring interactive design, hover effects, and mobile-friendly layout.

## Features

### 🎨 Design & Layout

- Modern, clean design inspired by bakery aesthetics
- Responsive layout that works on all devices
- Beautiful color scheme with warm bakery colors
- Professional typography using Google Fonts (Playfair Display & Inter)

### 🔄 Interactive Elements

- Smooth scrolling navigation
- Mobile hamburger menu with animations
- Menu category filtering
- Add to cart functionality with animations
- Image gallery with modal view
- Contact form with validation
- Hover effects throughout the site
- Floating animations on hero section

### 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interactions
- Collapsible navigation menu

### ⚡ Performance & UX

- Fast loading with optimized animations
- Smooth transitions and micro-interactions
- Accessibility considerations
- SEO-friendly structure

## File Structure

```
kurtos/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── assets/
│   └── logo.png       # Your Kurtos logo
└── README.md          # This file
```

## Getting Started

1. **Open the website**: Simply open `index.html` in your web browser
2. **Replace images**: Add your own images to the `assets` folder and update image references
3. **Customize content**: Edit the HTML to match your specific menu items and information
4. **Update colors**: Modify the CSS variables in `:root` to match your brand colors

## Customization

### Adding Menu Items

1. Copy an existing `.menu-item` div in the HTML
2. Update the content (name, description, price)
3. Add a background image class in CSS for the new item

### Updating Colors

Modify these CSS variables in `styles.css`:

```css
:root {
  --primary-color: #8b4513; /* Main brown color */
  --secondary-color: #d2691e; /* Lighter brown */
  --accent-color: #f4a460; /* Light accent */
  --cream-color: #fff8dc; /* Background cream */
  /* ... */
}
```

### Adding Images

1. Place your images in the `assets` folder
2. Update the background-image references in CSS
3. Or use `<img>` tags in HTML for better SEO

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- Vanilla JavaScript
- Font Awesome icons
- Google Fonts

## Features to Add Later

- Online ordering system
- Payment integration
- Customer reviews section
- Blog/news section
- Multi-language support
- Dark mode toggle

## Support

For any questions or customization help, refer to the code comments or web development documentation.

---

**Note**: This is a static website template. For full e-commerce functionality, you'll need to integrate with a backend system and payment processor.
