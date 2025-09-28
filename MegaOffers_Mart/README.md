# MegaOffers_Mart - E-Commerce Website

## 🛍️ Project Overview

**MegaOffers_Mart** is a modern, responsive e-commerce website built with vanilla HTML, CSS, and JavaScript. The platform offers a seamless shopping experience with features like product browsing, user authentication, shopping cart functionality, and order management.

## ✨ Features

### 🎯 Core Functionality
- **Product Catalog**: Browse through 32+ products across multiple categories
- **Category Filtering**: Filter products by Electronics, Fashion, Home, and Accessories
- **Search Functionality**: Real-time product search
- **Featured Products**: Interactive carousel showcasing top products
- **Shopping Cart**: Add/remove items with quantity management
- **User Authentication**: Secure login and signup system
- **Order Management**: Track and view order history
- **Product Reviews**: Rate and review products
- **Responsive Design**: Mobile-friendly interface

### 🛒 Shopping Experience
- **Product Details Modal**: Detailed view with reviews and ratings
- **Price Display**: INR currency with discount offers
- **Cart Sidebar**: Slide-out cart with item management
- **Toast Notifications**: User feedback for actions
- **Local Storage**: Persistent cart and user data

### 🎨 User Interface
- **Dark Theme**: Modern dark color scheme
- **Smooth Animations**: Hover effects and transitions
- **Professional Layout**: Clean and intuitive design
- **Mobile Responsive**: Optimized for all screen sizes

## 🚀 Technology Stack

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Swiper.js**: Touch-enabled image carousel
- **LocalStorage API**: Client-side data persistence

### External Libraries
- **Swiper.js v11**: For featured products carousel
- **Google Fonts**: Typography enhancement

## 📁 Project Structure

```
ecommerce-site/
├── index.html          # Main homepage
├── login.html          # User login page
├── signup.html         # User registration page
├── orders.html         # Order history page
├── script.js           # Main JavaScript functionality
├── auth.js             # Authentication logic
├── style.css           # Main stylesheet
├── requirements.txt    # Project dependencies
├── README.md          # Project documentation
└── images/            # Product images
    ├── phone.jpg
    ├── laptop.jpg
    ├── headphones.jpg
    └── ... (32 product images)
```

## 🛠️ Installation & Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Quick Start
1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Start Shopping!** No additional setup required

### Development Setup
1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ecommerce-site
   ```

2. **Serve locally** (optional):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access the application**:
   - Direct: Open `index.html` in browser
   - Local server: Visit `http://localhost:8000`

## 📖 Usage Guide

### For Customers
1. **Browse Products**: Use category filters or search
2. **View Details**: Click on product images for detailed view
3. **Add to Cart**: Click "Add to Cart" button
4. **Manage Cart**: Use cart icon to view/modify items
5. **Checkout**: Click "Order Now" to place order
6. **Track Orders**: View order history in "My Orders"

### For Developers
1. **Customize Products**: Edit `products` array in `script.js`
2. **Modify Styling**: Update `style.css` for design changes
3. **Add Features**: Extend functionality in JavaScript files
4. **Database Integration**: Replace LocalStorage with backend API

## 🎯 Product Categories

### 📱 Electronics (12 products)
- Smartphones (iPhone, iQOO)
- Laptops (Pro, Slim models)
- Audio devices (Headphones, Earbuds, Speakers)
- Wearables (Smartwatches)
- Gaming (Console)

### 👕 Fashion (8 products)
- Clothing (Jackets, T-shirts, Jeans, Dresses)
- Footwear (Sneakers)
- Bags (Backpacks, Handbags)

### 🏠 Home & Living (8 products)
- Furniture (Sofa, Bed, Chairs, Tables)
- Appliances (Coffee Maker, Lamp)
- Decor (Wall Art)

### 🎁 Accessories (4 products)
- Watches, Sunglasses, Perfumes, Belts

## 💰 Pricing & Offers

- **Currency**: Indian Rupees (INR)
- **Discount System**: Dynamic offers (5-20% off)
- **Price Range**: ₹1,245 - ₹95,450
- **Special Offers**: Featured on product cards

## 🔐 User Authentication

### Registration
- Full name, email, and password required
- Email validation and duplicate checking
- Automatic redirect to login after signup

### Login
- Email and password authentication
- Session persistence using LocalStorage
- Profile dropdown with logout option

### Security Features
- Client-side validation
- Protected routes (orders page)
- Session management

## 📊 Data Management

### LocalStorage Usage
- **Users**: Registered user accounts
- **LoggedInUser**: Current session data
- **Orders**: Order history and details
- **Reviews**: Product reviews and ratings
- **Cart**: Shopping cart persistence

### Data Structure
```javascript
// User Object
{
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password"
}

// Product Object
{
  id: 1,
  name: "iPhone",
  category: "electronics",
  price: 1150,
  desc: "Latest apple with powerful features.",
  img: "images/phone.jpg"
}

// Order Object
{
  id: timestamp,
  userEmail: "user@example.com",
  items: [...],
  total: 1500,
  placedAt: "2024-01-01T00:00:00.000Z"
}
```

## 🎨 Customization

### Adding New Products
1. Add product object to `products` array in `script.js`
2. Include product image in `images/` folder
3. Update category filters if needed

### Styling Modifications
- **Colors**: Update CSS custom properties
- **Layout**: Modify Grid/Flexbox properties
- **Typography**: Change font families and sizes
- **Animations**: Adjust transition durations

### Feature Extensions
- **Payment Integration**: Add payment gateway
- **Backend API**: Connect to server-side database
- **Admin Panel**: Create product management interface
- **Email Notifications**: Implement order confirmations

## 🐛 Troubleshooting

### Common Issues
1. **Images not loading**: Check file paths in `images/` folder
2. **Cart not persisting**: Ensure LocalStorage is enabled
3. **Responsive issues**: Test on different screen sizes
4. **Authentication errors**: Clear browser LocalStorage

### Browser Compatibility
- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 🤝 Contributing

### Development Guidelines
1. Follow existing code structure
2. Maintain responsive design
3. Test across different browsers
4. Update documentation for new features

### Code Style
- Use meaningful variable names
- Comment complex functionality
- Follow consistent indentation
- Validate HTML and CSS

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Team

- **Frontend Development**: HTML, CSS, JavaScript
- **UI/UX Design**: Responsive design and user experience
- **Product Management**: E-commerce functionality

## 🔮 Future Enhancements

### Planned Features
- [ ] Payment gateway integration
- [ ] Backend API development
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Product recommendations
- [ ] Wishlist functionality
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Social media integration
- [ ] Mobile app development

### Technical Improvements
- [ ] Progressive Web App (PWA)
- [ ] Service Worker implementation
- [ ] Database migration
- [ ] API documentation
- [ ] Unit testing
- [ ] Performance optimization
- [ ] SEO improvements
- [ ] Accessibility enhancements

## 📞 Support

For support, questions, or contributions:
- **Issues**: Create GitHub issues for bugs
- **Features**: Submit feature requests
- **Documentation**: Help improve this README

---

**MegaOffers_Mart** - Your one-stop destination for quality products at amazing prices! 🛍️✨
