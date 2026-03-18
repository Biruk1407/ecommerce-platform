import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { authService } from '../services/authService';
import { cartService } from '../services/cartService';
import { productService } from '../services/productService';
import { notificationService } from '../services/notificationService';
import { analyticsService } from '../services/analyticsService';

// ============================================================================
// AUTH PROVIDER
// ============================================================================

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        error: null
      };
    case 'LOGIN_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null
      };
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    user: null,
    token: localStorage.getItem('token'),
    loading: false,
    error: null
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          dispatch({ type: 'SET_LOADING', payload: true });
          const user = await authService.getCurrentUser();
          dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
        } catch (error) {
          localStorage.removeItem('token');
          dispatch({ type: 'LOGOUT' });
        } finally {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      }
    };
    initAuth();
  }, []);

  const login = useCallback(async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await authService.login({ email, password });
      localStorage.setItem('token', response.token);
      dispatch({ type: 'LOGIN_SUCCESS', payload: response });
      
      analyticsService.trackEvent('login', { method: 'email' });
      toast.success('Logged in successfully!');
      
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
      
      return response;
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
      toast.error(error.message || 'Login failed');
      throw error;
    }
  }, [navigate, location]);

  const register = useCallback(async (userData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await authService.register(userData);
      localStorage.setItem('token', response.token);
      dispatch({ type: 'LOGIN_SUCCESS', payload: response });
      
      analyticsService.trackEvent('register', { method: 'email' });
      toast.success('Account created successfully!');
      
      navigate('/profile');
      return response;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      toast.error(error.message || 'Registration failed');
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [navigate]);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      dispatch({ type: 'LOGOUT' });
      analyticsService.trackEvent('logout');
      toast.success('Logged out successfully');
      navigate('/');
    }
  }, [navigate]);

  const updateUser = useCallback(async (userData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const updatedUser = await authService.updateProfile(userData);
      dispatch({ type: 'UPDATE_USER', payload: updatedUser });
      toast.success('Profile updated successfully');
      return updatedUser;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      toast.error(error.message || 'Failed to update profile');
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const value = useMemo(() => ({
    ...state,
    login,
    register,
    logout,
    updateUser
  }), [state, login, register, logout, updateUser]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// ============================================================================
// CART PROVIDER
// ============================================================================

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(
        item => item.id === action.payload.id && 
        item.variantId === action.payload.variantId
      );
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id && item.variantId === action.payload.variantId
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item
          )
        };
      }
      
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }]
      };
      
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => 
          !(item.id === action.payload.id && item.variantId === action.payload.variantId)
        )
      };
      
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id && item.variantId === action.payload.variantId
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
      
    case 'CLEAR_CART':
      return { ...state, items: [] };
      
    case 'APPLY_COUPON':
      return { ...state, coupon: action.payload };
      
    case 'REMOVE_COUPON':
      return { ...state, coupon: null };
      
    case 'SET_SHIPPING':
      return { ...state, shipping: action.payload };
      
    case 'SET_CART':
      return { ...state, ...action.payload };
      
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    coupon: null,
    shipping: null,
    loading: false,
    error: null
  });

  const addItem = useCallback((item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
    cartService.addToCart(item);
    analyticsService.trackEvent('add_to_cart', { 
      productId: item.id,
      variantId: item.variantId,
      quantity: item.quantity 
    });
    toast.success('Item added to cart');
  }, []);

  const removeItem = useCallback((item) => {
    dispatch({ type: 'REMOVE_ITEM', payload: item });
    cartService.removeFromCart(item);
    toast.success('Item removed from cart');
  }, []);

  const updateQuantity = useCallback((item, quantity) => {
    if (quantity < 1) return;
    dispatch({ type: 'UPDATE_QUANTITY', payload: { ...item, quantity } });
    cartService.updateCartItem(item, quantity);
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
    cartService.clearCart();
  }, []);

  const applyCoupon = useCallback(async (code) => {
    try {
      const coupon = await cartService.validateCoupon(code);
      dispatch({ type: 'APPLY_COUPON', payload: coupon });
      toast.success('Coupon applied successfully');
      return coupon;
    } catch (error) {
      toast.error(error.message || 'Invalid coupon code');
      throw error;
    }
  }, []);

  const removeCoupon = useCallback(() => {
    dispatch({ type: 'REMOVE_COUPON' });
    toast.success('Coupon removed');
  }, []);

  const setShipping = useCallback((method) => {
    dispatch({ type: 'SET_SHIPPING', payload: method });
  }, []);

  const loadCart = useCallback(async () => {
    try {
      const cart = await cartService.getCart();
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      console.error('Failed to load cart:', error);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Calculate totals
  const subtotal = useMemo(() => 
    state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  , [state.items]);

  const discount = useMemo(() => {
    if (!state.coupon) return 0;
    if (state.coupon.type === 'percentage') {
      return (subtotal * state.coupon.value) / 100;
    }
    return state.coupon.value;
  }, [subtotal, state.coupon]);

  const shippingCost = useMemo(() => 
    state.shipping?.cost || 0
  , [state.shipping]);

  const tax = useMemo(() => 
    (subtotal - discount) * 0.1 // 10% tax
  , [subtotal, discount]);

  const total = useMemo(() => 
    subtotal - discount + shippingCost + tax
  , [subtotal, discount, shippingCost, tax]);

  const itemCount = useMemo(() => 
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  , [state.items]);

  const value = useMemo(() => ({
    ...state,
    subtotal,
    discount,
    shippingCost,
    tax,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
    setShipping,
    loadCart
  }), [state, subtotal, discount, shippingCost, tax, total, itemCount, addItem, removeItem, updateQuantity, clearCart, applyCoupon, removeCoupon, setShipping, loadCart]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// ============================================================================
// THEME PROVIDER
// ============================================================================

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const value = useMemo(() => ({
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    isLight: theme === 'light'
  }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// ============================================================================
// NOTIFICATION PROVIDER
// ============================================================================

const NotificationContext = createContext();

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications].slice(0, 50)
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };
    case 'MARK_AS_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
        unreadCount: state.unreadCount - 1
      };
    case 'MARK_ALL_AS_READ':
      return {
        ...state,
        notifications: state.notifications.map(n => ({ ...n, read: true })),
        unreadCount: 0
      };
    case 'CLEAR_ALL':
      return { ...state, notifications: [], unreadCount: 0 };
    default:
      return state;
  }
};

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, {
    notifications: [],
    unreadCount: 0
  });

  useEffect(() => {
    // Load notifications from service
    const loadNotifications = async () => {
      try {
        const notifications = await notificationService.getNotifications();
        notifications.forEach(n => dispatch({ type: 'ADD_NOTIFICATION', payload: n }));
      } catch (error) {
        console.error('Failed to load notifications:', error);
      }
    };
    loadNotifications();

    // Subscribe to real-time notifications
    const unsubscribe = notificationService.subscribe((notification) => {
      dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
      if (!notification.read) {
        toast(notification.message, {
          icon: notification.icon,
          duration: 5000
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const addNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
      ...notification
    };
    dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification });
    return newNotification;
  }, []);

  const removeNotification = useCallback((id) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  }, []);

  const markAsRead = useCallback((id) => {
    dispatch({ type: 'MARK_AS_READ', payload: id });
    notificationService.markAsRead(id);
  }, []);

  const markAllAsRead = useCallback(() => {
    dispatch({ type: 'MARK_ALL_AS_READ' });
    notificationService.markAllAsRead();
  }, []);

  const clearAll = useCallback(() => {
    dispatch({ type: 'CLEAR_ALL' });
    notificationService.clearAll();
  }, []);

  const value = useMemo(() => ({
    ...state,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    clearAll
  }), [state, addNotification, removeNotification, markAsRead, markAllAsRead, clearAll]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

// ============================================================================
// MODAL PROVIDER
// ============================================================================

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [modals, setModals] = useState([]);

  const openModal = useCallback((modal) => {
    const id = Date.now().toString();
    setModals(prev => [...prev, { id, ...modal, isOpen: true }]);
    return id;
  }, []);

  const closeModal = useCallback((id) => {
    setModals(prev => prev.filter(modal => modal.id !== id));
  }, []);

  const closeAllModals = useCallback(() => {
    setModals([]);
  }, []);

  const updateModal = useCallback((id, updates) => {
    setModals(prev => prev.map(modal =>
      modal.id === id ? { ...modal, ...updates } : modal
    ));
  }, []);

  const value = useMemo(() => ({
    modals,
    openModal,
    closeModal,
    closeAllModals,
    updateModal
  }), [modals, openModal, closeModal, closeAllModals, updateModal]);

  return (
    <ModalContext.Provider value={value}>
      {children}
      {modals.map(modal => (
        <Modal key={modal.id} {...modal} onClose={() => closeModal(modal.id)} />
      ))}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};