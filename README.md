# LUXE - Premium Fashion E-Commerce Website

A fully functional e-commerce website for luxury clothing and accessories, built with HTML, CSS, and JavaScript.

## Features

### Shopping Experience
- **Product Catalogue** - Men's, Women's, and Accessories collections with high-quality imagery
- **Size Selection** - Interactive size selector (XS-XL for clothing, S-XL for hats)
- **Shopping Cart** - Persistent cart with product images, size display, and price calculations
- **Search Functionality** - Full-screen search overlay with real-time product filtering
- **Sale Section** - Discounted items with sale badges and original pricing

### Checkout & Payment
- **Multiple Payment Options** - Credit/Debit Card, PayPal, Apple Pay, Google Pay
- **Order Summary** - Detailed breakdown with subtotal, 20% VAT, and total
- **Professional Modals** - Success/error notifications for all user actions

### Account Management
- **User Registration & Login** - LocalStorage-based authentication system
- **Profile Dashboard** - View orders, manage account details, and shipping addresses
- **Default Test Account** - Email: test@luxe.com | Password: password

### Design & UX
- **Responsive Design** - Mobile-friendly with hamburger menu navigation
- **Colour Scheme** - Navy (#1a2332), Gold (#d4af37), Cream (#f5f1e8)
- **Modern UI** - Clean product cards, smooth transitions, and professional layouts
- **Video Hero Section** - Engaging homepage with video background

## Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Custom styling with CSS Grid and Flexbox
- **JavaScript (ES6)** - Dynamic functionality and DOM manipulation
- **LocalStorage API** - Data persistence for cart and user accounts
- **Font Awesome** - Icons for navigation and UI elements

## Pages

- `index.html` - Homepage with featured products and collections
- `men.html` - Men's clothing collection (8 products)
- `women.html` - Women's clothing collection (8 products)
- `accessories.html` - Accessories for men and women
- `sale.html` - Discounted items across all categories
- `checkout.html` - Payment and shipping information
- `account.html` - Login and registration
- `profile.html` - User dashboard
- `contact.html` - Contact form with Google Maps integration
- `shipping.html` - Delivery information
- `returns.html` - Returns policy
- `faq.html` - Frequently asked questions

## Key Functionality

### Cart System
- Add products with selected sizes
- View cart items with images and sizes
- Remove individual items
- Automatic price calculation with 20% VAT
- Cart count badge on all pages
- Persistent across page navigation

### Size Selection
- Required before adding to cart
- Visual feedback on selection
- Displayed in cart and checkout
- Different sizing for hats (S-XL vs XS-XL)

### Payment Processing
- Dynamic form fields based on payment method
- Card details only shown for card payments
- Order confirmation with payment method display
- Cart cleared after successful order

## Installation

1. Clone or download the repository
2. Open `index.html` in a web browser
3. No build process or dependencies required

## Usage

### Shopping
1. Browse products by category (Men/Women/Accessories/Sale)
2. Select a size for clothing items
3. Click "Add to Cart"
4. View cart by clicking the shopping bag icon
5. Proceed to checkout

### Account
1. Click the user icon to access account page
2. Register a new account or use test credentials
3. Login to access profile dashboard
4. View orders and manage account details

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

- Backend integration for real payment processing
- Product reviews and ratings
- Wishlist functionality
- Order tracking system
- Email notifications
- Advanced filtering and sorting
- Product quick view
- Related products recommendations

## Colour Palette

- **Primary (Navy)**: #1a2332
- **Secondary (Gold)**: #d4af37
- **Accent (Cream)**: #f5f1e8
- **Text**: #2c3e50
- **Light**: #ffffff

## Credits

- Product images from Unsplash and local assets
- Icons from Font Awesome
- Fonts from system defaults

## Licence

This project is for portfolio purposes.

---

**Note**: This is a front-end demonstration project. All payment processing is simulated, and no real transactions occur. User data is stored locally in the browser.
