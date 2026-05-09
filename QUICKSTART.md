# Veloura - Quick Start Guide

## 🚀 Get Started in 30 Seconds

### Step 1: Open the Website
Choose one method:

**Method A - Direct (Easiest)**
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

**Method B - Local Server**
```bash
# Python 3
python -m http.server 8000
# Then open: http://localhost:8000

# Python 2
python -m SimpleHTTPServer 8000
# Then open: http://localhost:8000

# Node.js
npm install -g http-server
http-server
# Then open: http://localhost:8080
```

---

## 🛍️ How to Use Veloura

### 1. Browse Products
1. Click "Shop Collection" button or navigate to Shop section
2. View 8 premium fashion items
3. Use filters to browse by category:
   - All
   - Tops
   - Bottoms
   - Dresses
   - Accessories

### 2. Add Products to Cart
1. Click "Add to Cart" on any product
2. See notification confirming item added
3. Cart count updates in header

### 3. Design Custom Clothing
1. Click "Design Custom" button or navigate to Design section
2. Customize your design:
   - Select garment type (T-Shirt, Hoodie, etc.)
   - Pick base color
   - Enter your text (up to 30 characters)
   - Choose text color
   - Adjust price if desired
3. Watch preview update in real-time
4. Click "Add to Cart"

### 4. Review Your Cart
1. Click cart icon (🛍️) in header
2. See all items with prices
3. View subtotal, shipping ($10), and total
4. Remove items if needed

### 5. Checkout
1. Click "Proceed to Checkout"
2. Fill in shipping information:
   - Full Name
   - Email
   - Address
   - City, State, ZIP
3. Fill in payment information:
   - Cardholder Name
   - Card Number
   - Expiration (MM/YY)
   - CVC
4. Click "Complete Purchase"
5. See order confirmation with order number

### 6. Continue Shopping
1. Click "Continue Shopping" after confirmation
2. Cart clears automatically
3. Start shopping again!

---

## 💡 Tips & Tricks

### Design Studio Tips
- **Real-Time Preview**: See changes instantly as you type
- **Color Picker**: Click the color box to open color picker
- **Hex Values**: See exact color codes displayed
- **Max Text**: 30 characters maximum for design text
- **Price Range**: Set any price from $49.99+

### Shopping Tips
- **Filters**: Use category filters to narrow down products
- **Cart Persistence**: Your cart saves automatically
- **Refresh Safe**: Close browser and cart items remain
- **Multiple Items**: Add same product multiple times
- **Mix & Match**: Combine products and custom designs

### Mobile Tips
- **Hamburger Menu**: Click ☰ on mobile to open menu
- **Touch Friendly**: All buttons sized for touch
- **Responsive**: Works on all screen sizes
- **Smooth Scroll**: Tap navigation links to scroll

---

## 🎨 Customization Guide

### Change Colors
Edit `styles.css` root variables:
```css
:root {
    --gold: #d4af37;           /* Primary accent */
    --rose-gold: #b76e79;      /* Secondary accent */
    --hero-bg: linear-gradient(135deg, #2c1810 0%, #1a0f0a 100%);
    /* ... more colors ... */
}
```

### Add Products
Edit `script.js` products array:
```javascript
const products = [
    {
        id: 9,
        name: 'New Product',
        category: 'tops',
        price: 99.99,
        description: 'Product description'
    }
];
```

### Change Garment Types
Edit `index.html` select options:
```html
<select id="garmentType">
    <option value="tshirt">T-Shirt</option>
    <option value="newtype">New Type</option>
</select>
```

---

## 🔧 Troubleshooting

### Issue: Page won't load
**Solution**: Ensure all files (index.html, styles.css, script.js) are in same folder

### Issue: Styles look wrong
**Solution**: Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

### Issue: Cart not saving
**Solution**: Check if localStorage is enabled in browser settings

### Issue: Mobile menu not working
**Solution**: Try different browser or clear cache

### Issue: Colors look different
**Solution**: Normal - different monitors display colors differently

---

## 📱 Mobile Testing

### Test on Different Devices
- iPhone: 390x844
- iPad: 768x1024
- Android: 360x800
- Desktop: 1920x1080

### Using Browser DevTools
1. Press F12 to open DevTools
2. Click device icon (top-left)
3. Select device from dropdown
4. Test all features

---

## 🌐 Deploy to Internet

### Option 1: GitHub Pages (Free)
1. Create GitHub account
2. Create new repository named `veloura`
3. Upload files
4. Enable Pages in settings
5. Access at: `https://username.github.io/veloura`

### Option 2: Netlify (Free)
1. Go to netlify.com
2. Click "Deploy manually"
3. Drag and drop folder
4. Done! Get instant URL

### Option 3: Vercel (Free)
1. Go to vercel.com
2. Click "New Project"
3. Upload files
4. Deploy
5. Get instant URL

---

## 📊 File Sizes

| File | Size | Purpose |
|------|------|---------|
| index.html | 8 KB | Structure |
| styles.css | 25 KB | Styling |
| script.js | 12 KB | Functionality |
| **Total** | **45 KB** | **Very lightweight!** |

---

## ✨ Features at a Glance

✅ 8 Premium Products
✅ 5 Product Categories
✅ Custom Design Studio
✅ Real-Time Preview
✅ Shopping Cart
✅ Checkout System
✅ Order Confirmation
✅ Mobile Responsive
✅ Data Persistence
✅ Smooth Animations
✅ Premium Design
✅ No Dependencies

---

## 🎯 Next Steps

1. **Open the site** - Use one of the methods above
2. **Explore products** - Browse the shop
3. **Try design studio** - Create custom design
4. **Test checkout** - Complete a test order
5. **Share feedback** - Let us know what you think!

---

## 📞 Need Help?

### Check These Resources
- `README.md` - Project overview
- `DEPLOYMENT.md` - Deployment guide
- `FEATURES.md` - Complete features list
- `test.html` - Test suite and checklist

### Browser Console
Press F12 and check Console tab for any errors

### Common Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Try different browser
- Check file paths are correct
- Ensure all files in same directory

---

## 🎉 You're Ready!

Veloura is ready to use. Start shopping and designing now!

**Enjoy the premium fashion experience!**

---

*Veloura - Premium Fashion Design Platform*
*Version 1.0 | Production Ready*
