import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import App from '../App';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import PublicRoute from '../components/auth/PublicRoute';
import RoleBasedRoute from '../components/auth/RoleBasedRoute';

// Lazy load pages
const HomePage = React.lazy(() => import('../pages/Home/HomePage'));
const ProductListPage = React.lazy(() => import('../pages/Products/ProductListPage'));
const ProductDetailPage = React.lazy(() => import('../pages/Products/ProductDetailPage'));
const CategoryPage = React.lazy(() => import('../pages/Categories/CategoryPage'));
const CartPage = React.lazy(() => import('../pages/Cart/CartPage'));
const CheckoutPage = React.lazy(() => import('../pages/Checkout/CheckoutPage'));
const SearchPage = React.lazy(() => import('../pages/Search/SearchPage'));
const WishlistPage = React.lazy(() => import('../pages/Wishlist/WishlistPage'));
const ProfilePage = React.lazy(() => import('../pages/Profile/ProfilePage'));
const OrderHistoryPage = React.lazy(() => import('../pages/Orders/OrderHistoryPage'));
const LoginPage = React.lazy(() => import('../pages/Auth/LoginPage'));
const RegisterPage = React.lazy(() => import('../pages/Auth/RegisterPage'));
const ForgotPasswordPage = React.lazy(() => import('../pages/Auth/ForgotPasswordPage'));
const ResetPasswordPage = React.lazy(() => import('../pages/Auth/ResetPasswordPage'));
const AboutPage = React.lazy(() => import('../pages/About/AboutPage'));
const ContactPage = React.lazy(() => import('../pages/Contact/ContactPage'));
const FAQPage = React.lazy(() => import('../pages/FAQ/FAQPage'));
const TermsPage = React.lazy(() => import('../pages/Legal/TermsPage'));
const PrivacyPage = React.lazy(() => import('../pages/Legal/PrivacyPage'));
const ShippingPage = React.lazy(() => import('../pages/Shipping/ShippingPage'));
const ReturnsPage = React.lazy(() => import('../pages/Returns/ReturnsPage'));
const BlogPage = React.lazy(() => import('../pages/Blog/BlogPage'));
const BlogPostPage = React.lazy(() => import('../pages/Blog/BlogPostPage'));
const NotFoundPage = React.lazy(() => import('../pages/Error/NotFoundPage'));
const ServerErrorPage = React.lazy(() => import('../pages/Error/ServerErrorPage'));

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />} errorElement={<ServerErrorPage />}>
      {/* Public Routes */}
      <Route index element={<HomePage />} />
      <Route path="products" element={<ProductListPage />} />
      <Route path="product/:id" element={<ProductDetailPage />} />
      <Route path="category/:slug" element={<CategoryPage />} />
      <Route path="cart" element={<CartPage />} />
      <Route path="search" element={<SearchPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="faq" element={<FAQPage />} />
      <Route path="terms" element={<TermsPage />} />
      <Route path="privacy" element={<PrivacyPage />} />
      <Route path="shipping" element={<ShippingPage />} />
      <Route path="returns" element={<ReturnsPage />} />
      <Route path="blog" element={<BlogPage />} />
      <Route path="blog/:id" element={<BlogPostPage />} />
      
      {/* Auth Routes - Public only when not authenticated */}
      <Route element={<PublicRoute />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password/:token" element={<ResetPasswordPage />} />
      </Route>
      
      {/* Protected Routes - Require authentication */}
      <Route element={<ProtectedRoute />}>
        <Route path="profile" element={<ProfilePage />} />
        <Route path="orders" element={<OrderHistoryPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
      </Route>
      
      {/* Admin Routes - Require admin role */}
      <Route element={<RoleBasedRoute allowedRoles={['admin']} />}>
        <Route path="admin/dashboard" element={React.lazy(() => import('../pages/Admin/DashboardPage'))} />
        <Route path="admin/products" element={React.lazy(() => import('../pages/Admin/ProductsPage'))} />
        <Route path="admin/orders" element={React.lazy(() => import('../pages/Admin/OrdersPage'))} />
        <Route path="admin/users" element={React.lazy(() => import('../pages/Admin/UsersPage'))} />
        <Route path="admin/settings" element={React.lazy(() => import('../pages/Admin/SettingsPage'))} />
      </Route>
      
      {/* 404 Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  )
);

// Route configuration for navigation and breadcrumbs
export const routeConfig = {
  home: { path: '/', label: 'Home', breadcrumb: 'Home' },
  products: { path: '/products', label: 'Products', breadcrumb: 'Products' },
  productDetail: { path: '/product/:id', label: 'Product Details', breadcrumb: 'Product' },
  category: { path: '/category/:slug', label: 'Category', breadcrumb: 'Category' },
  cart: { path: '/cart', label: 'Cart', breadcrumb: 'Cart' },
  checkout: { path: '/checkout', label: 'Checkout', breadcrumb: 'Checkout' },
  search: { path: '/search', label: 'Search', breadcrumb: 'Search Results' },
  wishlist: { path: '/wishlist', label: 'Wishlist', breadcrumb: 'My Wishlist' },
  profile: { path: '/profile', label: 'Profile', breadcrumb: 'My Profile' },
  orders: { path: '/orders', label: 'Orders', breadcrumb: 'My Orders' },
  login: { path: '/login', label: 'Login', breadcrumb: 'Sign In' },
  register: { path: '/register', label: 'Register', breadcrumb: 'Create Account' },
  forgotPassword: { path: '/forgot-password', label: 'Forgot Password', breadcrumb: 'Reset Password' },
  about: { path: '/about', label: 'About', breadcrumb: 'About Us' },
  contact: { path: '/contact', label: 'Contact', breadcrumb: 'Contact Us' },
  faq: { path: '/faq', label: 'FAQ', breadcrumb: 'Frequently Asked Questions' },
  terms: { path: '/terms', label: 'Terms', breadcrumb: 'Terms & Conditions' },
  privacy: { path: '/privacy', label: 'Privacy', breadcrumb: 'Privacy Policy' },
  shipping: { path: '/shipping', label: 'Shipping', breadcrumb: 'Shipping Information' },
  returns: { path: '/returns', label: 'Returns', breadcrumb: 'Returns & Exchanges' },
  blog: { path: '/blog', label: 'Blog', breadcrumb: 'Blog' },
};

// Generate breadcrumbs based on current path
export const generateBreadcrumbs = (pathname) => {
  const paths = pathname.split('/').filter(Boolean);
  const breadcrumbs = [];
  let currentPath = '';
  
  breadcrumbs.push({
    label: 'Home',
    path: '/',
    isLast: paths.length === 0
  });
  
  paths.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const route = Object.values(routeConfig).find(r => 
      r.path === currentPath || 
      (r.path.includes(':') && segment.match(/^[a-zA-Z0-9-]+$/))
    );
    
    if (route) {
      let label = route.label;
      // Special handling for dynamic segments
      if (route.path.includes(':id') && segment) {
        label = 'Product Details';
      } else if (route.path.includes(':slug') && segment) {
        label = segment.split('-').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
      }
      
      breadcrumbs.push({
        label,
        path: currentPath,
        isLast: index === paths.length - 1
      });
    } else {
      breadcrumbs.push({
        label: segment.charAt(0).toUpperCase() + segment.slice(1),
        path: currentPath,
        isLast: index === paths.length - 1
      });
    }
  });
  
  return breadcrumbs;
};