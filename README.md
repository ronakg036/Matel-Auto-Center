# MATEL - 2-Wheeler Auto Parts Shop

A modern, fully-responsive React website for MATEL, a premium 2-wheeler auto parts retail shop. Built with React, Tailwind CSS, and Framer Motion for smooth animations and excellent user experience.

## 🎯 Features

### ✨ Modern Design
- **Dark Theme with Accent Colors**: Professional dark UI with orange/red accent colors
- **Fully Responsive**: Perfect on mobile, tablet, and desktop devices
- **Smooth Animations**: Framer Motion for fade-in, scale, and hover effects
- **Clean Typography**: Professional and readable font hierarchy

### 📱 Pages & Sections

1. **Navbar** - Sticky navigation with mobile-responsive menu
2. **Hero Section** - Attractive landing section with CTA buttons and background animations
3. **Categories** - 6 auto parts categories with hover effects
4. **Products** - Grid layout with 24 products, filterable by category
5. **About Us** - Company info with feature highlights
6. **Services** - 6 service offerings with icons
7. **Testimonials** - Customer reviews with ratings
8. **Contact** - Contact information and contact form
9. **Footer** - Links, social media, and copyright info
10. **Scroll to Top Button** - Floating button to jump to top

### 🎨 Design Features

- **Gradient Backgrounds**: Orange to secondary color gradients
- **Card Hover Effects**: Scale, shadow, and color transitions
- **Product Cards**: Display image, name, price, rating, and description
- **Interactive Forms**: Contact form with input validation
- **Icon-Based Content**: Using emoji for visual representation
- **Animations**: Fade-in on scroll, smooth transitions, pulse effects

## 🛠️ Tech Stack

- **React 18** - UI library with functional components
- **Tailwind CSS 3** - Utility-first CSS framework
- **Framer Motion** - Advanced animation library
- **Vite** - Lightning-fast build tool
- **PostCSS** - CSS transformation tool
- **Autoprefixer** - Vendor prefix handling

## 📁 Project Structure

```
/src
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation bar
│   ├── Hero.jsx        # Hero section
│   ├── Categories.jsx  # Categories showcase
│   ├── Products.jsx    # Products grid
│   ├── About.jsx       # About section
│   ├── Services.jsx    # Services section
│   ├── Testimonials.jsx # Customer reviews
│   ├── Contact.jsx     # Contact section & form
│   ├── Footer.jsx      # Footer
│   ├── Button.jsx      # Reusable button component
│   ├── SectionTitle.jsx # Section title component
│   ├── ProductCard.jsx # Product card component
│   ├── ScrollToTop.jsx # Scroll to top button
│   └── index.js        # Component exports
├── data.js             # All website data (products, categories, etc.)
├── App.jsx             # Main app component
├── App.css             # App styles
├── index.css           # Global styles
├── main.jsx            # React entry point
├── vite.svg
└── index.html          # HTML template
```

## 📊 Data Structure

All website data is stored in `src/data.js` including:

- **Shop Info**: Name, contact, address, hours
- **Products**: 24 products across 6 categories with price and ratings
- **Categories**: 6 auto parts categories
- **Services**: 6 service offerings
- **Testimonials**: 6 customer reviews
- **FAQ**: Q&A data (structure ready for implementation)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Clone or navigate to project directory**
```bash
cd Matel
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: '#ff6b35',      // Orange
  secondary: '#f7931e',    // Secondary orange
  dark: '#1a1a1a',         // Dark background
  'dark-light': '#2a2a2a', // Lighter dark
}
```

### Products & Data
Edit `src/data.js` to:
- Add/remove products
- Update categories
- Modify services
- Change testimonials
- Add new sections

### Components
All components are in `src/components/`:
- Each component is self-contained and reusable
- Components use Framer Motion for animations
- Props-based configuration for flexibility

## 📱 Responsive Design

- **Mobile**: Optimized for screens < 640px
- **Tablet**: Perfect for 640px - 1024px
- **Desktop**: Full experience on 1024px+

All sections are mobile-first and adapt beautifully to different screen sizes.

## ✨ Key Features

### Sticky Navbar
- Fixed navigation bar stays at top while scrolling
- Mobile-friendly hamburger menu
- Smooth scrolling to sections

### Smooth Animations
- Fade-in effects on page load
- Scale animations on hover
- Smooth scroll-to-section behavior
- Floating scroll-to-top button

### Interactive Product Cards
- Price display in primary color
- Star ratings with review counts
- "Add to Cart" buttons (UI only)
- Hover effects with elevation

### Contact Form
- Input validation (HTML5)
- Name, Email, Phone, Message fields
- Form submission handler (ready for backend integration)
- Clean, accessible form design

### Footer
- Multiple link sections
- Social media icons
- Copyright information
- Responsive grid layout

## 🔄 Component Hierarchy

```
App
├── Navbar
├── Hero
├── Categories
├── Products
├── About
├── Services
├── Testimonials
├── Contact
├── Footer
└── ScrollToTop
```

## 🎯 Future Enhancements

- [ ] Backend integration for form submission
- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Product search and filtering
- [ ] Payment gateway integration
- [ ] Admin dashboard for product management
- [ ] Customer account management
- [ ] Product reviews and ratings (user-submitted)
- [ ] Wishlist functionality
- [ ] Multi-language support

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is created for MATEL - 2-Wheeler Auto Parts.

## 🤝 Contributing

Feel free to fork, modify, and extend this project for your needs. All components are modular and can be easily customized.

## 📧 Contact

For inquiries about MATEL:
- **Phone**: +91 98765 43210
- **Email**: info@matel.com
- **Address**: 123 Auto Parts Street, Delhi - 110001

---

**Built with ❤️ using React, Tailwind CSS, and Framer Motion**
