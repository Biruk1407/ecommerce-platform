/**
 * Redux Selectors
 * Reusable selector functions for accessing Redux state
 */

import { createSelector } from '@reduxjs/toolkit';

// Auth Selectors
export const selectAuth = (state) => state.auth;

export const selectUser = createSelector(
  [selectAuth],
  (auth) => auth.user
);

export const selectIsAuthenticated = createSelector(
  [selectAuth],
  (auth) => !!auth.user && !auth.loading
);

export const selectAuthLoading = createSelector(
  [selectAuth],
  (auth) => auth.loading
);

export const selectAuthError = createSelector(
  [selectAuth],
  (auth) => auth.error
);

export const selectUserRole = createSelector(
  [selectUser],
  (user) => user?.role || 'user'
);

export const selectUserName = createSelector(
  [selectUser],
  (user) => user?.name || ''
);

export const selectUserEmail = createSelector(
  [selectUser],
  (user) => user?.email || ''
);

// Cart Selectors
export const selectCart = (state) => state.cart;

export const selectCartItems = createSelector(
  [selectCart],
  (cart) => cart.items
);

export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartTotalQuantity = createSelector(
  [selectCart],
  (cart) => cart.totalQuantity
);

export const selectCartTotalPrice = createSelector(
  [selectCart],
  (cart) => cart.totalPrice
);

export const selectCartSubtotal = createSelector(
  [selectCartTotalPrice],
  (totalPrice) => totalPrice
);

export const selectCartTax = createSelector(
  [selectCartSubtotal],
  (subtotal) => subtotal * 0.08 // 8% tax rate
);

export const selectCartShipping = createSelector(
  [selectCartSubtotal],
  (subtotal) => subtotal > 100 ? 0 : 9.99 // Free shipping over $100
);

export const selectCartGrandTotal = createSelector(
  [selectCartSubtotal, selectCartTax, selectCartShipping],
  (subtotal, tax, shipping) => subtotal + tax + shipping
);

export const selectCartItemById = (productId) => createSelector(
  [selectCartItems],
  (items) => items.find(item => item.productId === productId)
);

export const selectIsInCart = (productId) => createSelector(
  [selectCartItems],
  (items) => items.some(item => item.productId === productId)
);

export const selectCartItemQuantity = (productId) => createSelector(
  [selectCartItemById(productId)],
  (item) => item?.quantity || 0
);

// Product Selectors (if we add product slice later)
export const selectProducts = (state) => state.products?.items || [];

export const selectProductById = (productId) => createSelector(
  [selectProducts],
  (products) => products.find(product => product.id === productId)
);

export const selectProductsByCategory = (category) => createSelector(
  [selectProducts],
  (products) => products.filter(product => product.category === category)
);

export const selectFeaturedProducts = createSelector(
  [selectProducts],
  (products) => products.filter(product => product.featured)
);

export const selectProductLoading = (state) => state.products?.loading || false;

export const selectProductError = (state) => state.products?.error || null;

// UI Selectors (if we add UI slice later)
export const selectUI = (state) => state.ui || {};

export const selectIsModalOpen = (modalName) => createSelector(
  [selectUI],
  (ui) => ui.modals?.[modalName] || false
);

export const selectIsDrawerOpen = (drawerName) => createSelector(
  [selectUI],
  (ui) => ui.drawers?.[drawerName] || false
);

export const selectTheme = createSelector(
  [selectUI],
  (ui) => ui.theme || 'light'
);

// Combined Selectors
export const selectCartSummary = createSelector(
  [
    selectCartItems,
    selectCartTotalQuantity,
    selectCartTotalPrice,
    selectCartSubtotal,
    selectCartTax,
    selectCartShipping,
    selectCartGrandTotal
  ],
  (items, totalQuantity, totalPrice, subtotal, tax, shipping, grandTotal) => ({
    items,
    totalQuantity,
    totalPrice,
    subtotal,
    tax,
    shipping,
    grandTotal
  })
);

export const selectUserProfile = createSelector(
  [selectUser, selectIsAuthenticated, selectUserRole],
  (user, isAuthenticated, role) => ({
    user,
    isAuthenticated,
    role,
    isAdmin: role === 'admin',
    isCustomer: role === 'user' || role === 'customer'
  })
);

// Search and Filter Selectors
export const selectSearchQuery = (state) => state.search?.query || '';

export const selectSearchResults = createSelector(
  [selectProducts, selectSearchQuery],
  (products, query) => {
    if (!query) return products;
    const lowerQuery = query.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );
  }
);

// Wishlist Selectors (if we add wishlist slice later)
export const selectWishlist = (state) => state.wishlist?.items || [];

export const selectWishlistCount = createSelector(
  [selectWishlist],
  (items) => items.length
);

export const selectIsInWishlist = (productId) => createSelector(
  [selectWishlist],
  (items) => items.some(item => item.id === productId)
);

// Order Selectors (if we add order slice later)
export const selectOrders = (state) => state.orders?.items || [];

export const selectOrderById = (orderId) => createSelector(
  [selectOrders],
  (orders) => orders.find(order => order.id === orderId)
);

export const selectRecentOrders = createSelector(
  [selectOrders],
  (orders) => orders.slice(0, 5)
);

export const selectOrderHistory = createSelector(
  [selectOrders],
  (orders) => orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
);

// Notification Selectors (if we add notification slice later)
export const selectNotifications = (state) => state.notifications?.items || [];

export const selectUnreadNotifications = createSelector(
  [selectNotifications],
  (notifications) => notifications.filter(notification => !notification.read)
);

export const selectNotificationCount = createSelector(
  [selectUnreadNotifications],
  (notifications) => notifications.length
);

// Export all selectors as a single object for convenience
export const selectors = {
  // Auth
  selectAuth,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectUserRole,
  selectUserName,
  selectUserEmail,

  // Cart
  selectCart,
  selectCartItems,
  selectCartItemCount,
  selectCartTotalQuantity,
  selectCartTotalPrice,
  selectCartSubtotal,
  selectCartTax,
  selectCartShipping,
  selectCartGrandTotal,
  selectCartItemById,
  selectIsInCart,
  selectCartItemQuantity,

  // Products
  selectProducts,
  selectProductById,
  selectProductsByCategory,
  selectFeaturedProducts,
  selectProductLoading,
  selectProductError,

  // UI
  selectUI,
  selectIsModalOpen,
  selectIsDrawerOpen,
  selectTheme,

  // Combined
  selectCartSummary,
  selectUserProfile,

  // Search
  selectSearchQuery,
  selectSearchResults,

  // Wishlist
  selectWishlist,
  selectWishlistCount,
  selectIsInWishlist,

  // Orders
  selectOrders,
  selectOrderById,
  selectRecentOrders,
  selectOrderHistory,

  // Notifications
  selectNotifications,
  selectUnreadNotifications,
  selectNotificationCount
};

export default selectors;