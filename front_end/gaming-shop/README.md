# 🎮 Gaming Shop

A modern, responsive ecommerce website for gaming products built with React, Vite, and Tailwind CSS. Features a dark gaming theme with purple neon accents, smooth animations, and professional UI/UX design.

## ✨ Features

### 🏗️ Architecture

- **Clean Project Structure**: Organized folders for components, pages, contexts, hooks, services, and utilities
- **Reusable Components**: Modular component library with consistent styling
- **Context API**: State management for authentication and shopping cart
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes

### 🎨 Design System

- **Dark Gaming Theme**: Professional dark background with purple neon accents
- **Modern UI Components**: Cards, buttons, forms, and navigation with hover effects
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Typography**: Gaming-inspired fonts (Orbitron) with clean body text
- **Consistent Spacing**: Professional spacing and alignment throughout

### 🛒 Ecommerce Features

- **Product Catalog**: Search, filter, and sort products by category, price, and rating
- **Shopping Cart**: Add/remove items, quantity controls, and order summary
- **User Authentication**: Login/register with form validation and error handling
- **Admin Dashboard**: Product management, order tracking, and analytics
- **Wishlist**: Save favorite products for later

### 📱 Pages

- **Home**: Hero section, featured products, categories, and statistics
- **Products**: Advanced filtering, search, and product grid/list views
- **Cart**: Modern cart UI with quantity controls and checkout
- **Login/Register**: Professional authentication forms
- **Admin Dashboard**: Comprehensive admin panel with sidebar navigation

## 🚀 Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: Context API
- **HTTP Client**: Axios

## 📁 Project Structure

```
gaming-shop/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── EmptyState.jsx
│   │   └── Navbar.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── products.js
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── Admin.jsx
│   │   ├── Cart.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── Products.jsx
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── package.json
└── README.md
```

## 🛠️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd gaming-shop
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎯 Key Components

### Navbar

- Sticky navigation with gaming logo
- User dropdown menu with profile options
- Cart counter and dark mode toggle
- Mobile-responsive hamburger menu

### Product Cards

- Modern card design with hover animations
- Product badges (New, Sale, Out of Stock)
- Quick actions (Add to Cart, Wishlist, View)
- Rating and review display

### Forms

- Professional input styling with focus states
- Form validation with error messages
- Loading states and success feedback
- Consistent button designs

### Animations

- Page transitions with Framer Motion
- Hover effects on interactive elements
- Loading spinners and skeleton states
- Staggered animations for lists

## 🎨 Color Palette

- **Primary**: Purple (`#8b5cf6`) - Gaming purple
- **Secondary**: Cyan (`#06b6d4`) - Accent color
- **Background**: Dark (`#0a0a0a`) - Main background
- **Surface**: Gray (`#1f2937`) - Cards and surfaces
- **Text**: White/Gray - Text colors

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large**: > 1280px

## 🔧 Development

### Code Quality

- ESLint configuration for code consistency
- Clean, readable code with comments
- Consistent naming conventions
- Modular component architecture

### Performance

- Optimized images and assets
- Lazy loading for components
- Efficient state management
- Minimal bundle size

## 🚀 Deployment

The project is configured for deployment on:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Build the project with `npm run build` and deploy the `dist` folder.

## 📝 Demo Credentials

**Admin Login:**

- Email: `admin@gmail.com`
- Password: `1234`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ for the gaming community
