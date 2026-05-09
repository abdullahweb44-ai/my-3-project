# Veloura - Premium Fashion Design Platform

A modern, minimal, and mobile-friendly premium fashion e-commerce website with custom design capabilities.

## Features

### 🛍️ Shop Collection
- Browse curated premium fashion items
- Filter by category (Tops, Bottoms, Dresses, Accessories)
- Responsive product grid with hover effects
- Product details and pricing

### 🎨 Custom Design Studio
- Design your own custom garments
- Real-time preview of your design
- Customize:
  - Garment type (T-Shirt, Hoodie, Sweatshirt)
  - Base color
  - Custom text
  - Text color
  - Price
- Live preview updates as you design

### 🛒 Shopping Cart
- Add products and custom designs to cart
- View cart summary with subtotal, shipping, and total
- Remove items from cart
- Persistent cart storage (localStorage)
- Cart count badge in navigation

### 💳 Checkout System
- Shipping information form
- Payment information form
- Order confirmation with order number
- Form validation
- Clean, intuitive checkout flow

### 📱 Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface
- Hamburger menu for mobile navigation

### ✨ Modern UI/UX
- Minimal, elegant design
- Smooth animations and transitions
- Gold accent color for premium feel
- Professional typography
- Consistent spacing and layout

## Project Structure

```
veloura/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start shopping and designing!

## Usage

### Shopping
1. Navigate to the "Shop" section
2. Use filters to browse by category
3. Click "Add to Cart" on any product
4. View your cart by clicking the cart icon

### Custom Design
1. Navigate to the "Design" section
2. Select garment type
3. Choose base color
4. Enter your custom text
5. Select text color
6. Adjust price if desired
7. Click "Add to Cart"
8. View live preview as you design

### Checkout
1. Click the cart icon to view your cart
2. Review items and totals
3. Click "Proceed to Checkout"
4. Fill in shipping information
5. Enter payment details
6. Click "Complete Purchase"
7. Receive order confirmation

## Features Breakdown

### Navigation
- Sticky header with logo and navigation links
- Active link highlighting
- Cart count badge
- Mobile hamburger menu
- Smooth scroll navigation

### Hero Section
- Eye-catching headline
- Call-to-action buttons
- Responsive layout
- Premium aesthetic

### Product Display
- 8 pre-loaded products
- Category filtering
- Product cards with hover effects
- Price display
- Quick add to cart

### Design Studio
- Split layout (preview + controls)
- Real-time preview updates
- Color picker inputs
- Text input with character limit
- Price adjustment
- Responsive grid layout

### Cart Management
- Modal-based cart view
- Item removal
- Automatic calculations
- Persistent storage
- Empty state handling

### Checkout
- Multi-step form
- Shipping section
- Payment section
- Form validation
- Order confirmation

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #000000;
    --secondary-color: #FFFFFF;
    --accent-color: #D4AF37;
    --text-color: #333333;
    --light-gray: #F5F5F5;
    --border-color: #E0E0E0;
}
```

### Products
Edit the `products` array in `script.js` to add or modify products:
```javascript
const products = [
    {
        id: 1,
        name: 'Product Name',
        category: 'category',
        price: 99.99,
        description: 'Description'
    }
];
```

### Garment Types
Add more garment types in the HTML select element:
```html
<select id="garmentType">
    <option value="tshirt">T-Shirt</option>
    <option value="hoodie">Hoodie</option>
    <option value="sweatshirt">Sweatshirt</option>
    <!-- Add more options here -->
</select>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lightweight: No external dependencies
- Fast loading: Minimal CSS and JavaScript
- Optimized images: Placeholder system
- Smooth animations: CSS transitions
- Responsive: Mobile-first design

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus states on interactive elements

## Future Enhancements

- Product image uploads
- User accounts and order history
- Payment gateway integration
- Product reviews and ratings
- Wishlist functionality
- Size and fit guides
- Shipping calculator
- Discount codes
- Email notifications
- Admin dashboard

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please refer to the code comments or contact support.

---

**Veloura** - Where Premium Fashion Meets Personal Design
