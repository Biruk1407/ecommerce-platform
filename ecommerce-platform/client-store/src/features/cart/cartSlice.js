/**
 * CART FEATURE SLICE
 * Version: 3.0.0
 * Last Updated: 2024
 * Author: Enterprise Development Team
 * License: Proprietary
 * 
 * Comprehensive cart management with support for:
 * - Multiple cart types (shopping, wishlist, save for later, recurring)
 * - Cart operations (add, remove, update, clear)
 * - Price calculations (subtotal, tax, shipping, discounts)
 * - Coupon and promotion management
 * - Gift cards and loyalty points
 * - Shipping estimates
 * - Tax calculations
 * - Cart persistence
 * - Cross-device sync
 * - Abandoned cart tracking
 * - Cart analytics
 */

import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { 
  calculateTax,
  calculateShipping,
  calculateDiscount,
  validateCoupon,
  validateGiftCard,
  calculateLoyaltyPoints,
  estimateDelivery,
  checkInventory,
  reserveInventory,
  releaseInventory,
  getCartFromStorage,
  saveCartToStorage,
  syncCartWithServer,
  trackAbandonedCart,
  sendCartReminder,
  getCartAnalytics,
} from './cartApi';

// Initial state with comprehensive structure
const initialState = {
  // Cart identification
  id: null,
  type: 'shopping', // shopping, wishlist, saveForLater, recurring, subscription
  name: 'Default Cart',
  
  // Cart items
  items: [],
  itemsCount: 0,
  uniqueItemsCount: 0,
  
  // Price breakdown
  subtotal: 0,
  subtotalWithTax: 0,
  subtotalWithDiscount: 0,
  subtotalWithShipping: 0,
  
  // Taxes
  tax: {
    amount: 0,
    rate: 0,
    details: [],
    included: false,
    jurisdiction: null,
    exempt: false,
    exemptionCode: null,
  },
  
  // Shipping
  shipping: {
    amount: 0,
    method: null,
    methodId: null,
    carrier: null,
    service: null,
    estimatedDays: null,
    estimatedDate: null,
    trackingNumber: null,
    trackingUrl: null,
    insured: false,
    insuranceAmount: 0,
    signature: false,
    signatureRequired: false,
    options: [],
  },
  
  // Discounts
  discounts: {
    total: 0,
    applied: [],
    available: [],
  },
  
  // Coupons
  coupons: {
    applied: [],
    available: [],
    totalDiscount: 0,
  },
  
  // Gift cards
  giftCards: {
    applied: [],
    available: [],
    totalAmount: 0,
    remainingBalance: 0,
  },
  
  // Loyalty points
  loyalty: {
    points: 0,
    earned: 0,
    redeemed: 0,
    rate: 0,
    totalDiscount: 0,
  },
  
  // Store credit
  storeCredit: {
    available: 0,
    applied: 0,
    totalDiscount: 0,
  },
  
  // Totals
  total: 0,
  totalBeforeDiscount: 0,
  totalAfterDiscount: 0,
  totalWithTax: 0,
  totalWithShipping: 0,
  grandTotal: 0,
  amountDue: 0,
  amountPaid: 0,
  amountRefunded: 0,
  
  // Currency
  currency: 'USD',
  currencySymbol: '$',
  exchangeRate: 1,
  baseCurrency: 'USD',
  
  // Customer information
  customer: {
    id: null,
    email: null,
    firstName: null,
    lastName: null,
    phone: null,
    isGuest: true,
    notes: null,
  },
  
  // Shipping address
  shippingAddress: {
    id: null,
    firstName: null,
    lastName: null,
    company: null,
    address1: null,
    address2: null,
    city: null,
    state: null,
    postalCode: null,
    country: null,
    countryCode: null,
    phone: null,
    email: null,
    instructions: null,
    isResidential: true,
    isCommercial: false,
    isValidated: false,
    validationMessage: null,
  },
  
  // Billing address
  billingAddress: {
    id: null,
    firstName: null,
    lastName: null,
    company: null,
    address1: null,
    address2: null,
    city: null,
    state: null,
    postalCode: null,
    country: null,
    countryCode: null,
    phone: null,
    email: null,
    sameAsShipping: true,
    isValidated: false,
    validationMessage: null,
  },
  
  // Payment information
  payment: {
    method: null,
    methodId: null,
    provider: null,
    transactionId: null,
    authorizationCode: null,
    status: null,
    amount: 0,
    captured: false,
    refunded: false,
    refundAmount: 0,
    error: null,
    details: {},
  },
  
  // Checkout information
  checkout: {
    stage: 'cart', // cart, information, shipping, payment, review, complete
    completed: false,
    startedAt: null,
    completedAt: null,
    abandonedAt: null,
    recoveredAt: null,
    conversion: false,
    source: null,
    medium: null,
    campaign: null,
    content: null,
    term: null,
  },
  
  // Inventory
  inventory: {
    reserved: false,
    reservedAt: null,
    reservedUntil: null,
    available: true,
    lowStock: false,
    outOfStock: false,
    backorder: false,
    preorder: false,
    restockDate: null,
    messages: [],
  },
  
  // Validation
  validation: {
    isValid: true,
    errors: [],
    warnings: [],
    infos: [],
  },
  
  // Metadata
  metadata: {
    createdAt: null,
    updatedAt: null,
    expiresAt: null,
    version: 1,
    source: null,
    device: null,
    ip: null,
    userAgent: null,
    referrer: null,
    landingPage: null,
    utmParams: {},
  },
  
  // Sync status
  sync: {
    synced: true,
    syncedAt: null,
    pending: false,
    conflicts: [],
    lastSyncError: null,
  },
  
  // UI state
  ui: {
    loading: false,
    saving: false,
    validating: false,
    calculating: false,
    error: null,
    success: null,
    notification: null,
    modal: null,
    drawer: null,
  },
  
  // Analytics
  analytics: {
    viewed: false,
    viewedAt: null,
    abandoned: false,
    abandonedAt: null,
    recovered: false,
    recoveredAt: null,
    reminders: [],
    remindersSent: 0,
    lastReminderAt: null,
    converted: false,
    convertedAt: null,
    value: 0,
    items: 0,
    categories: [],
    brands: [],
    tags: [],
  },
  
  // Abandoned cart
  abandoned: {
    isAbandoned: false,
    abandonedAt: null,
    reminderSent: false,
    reminderCount: 0,
    lastReminderAt: null,
    recovered: false,
    recoveredAt: null,
    recoveryUrl: null,
    recoveryCode: null,
  },
  
  // Recovery
  recovery: {
    code: null,
    url: null,
    expiresAt: null,
    used: false,
    usedAt: null,
  },
  
  // History
  history: [],
  
  // Notes
  notes: [],
  
  // Tags
  tags: [],
  
  // Attachments
  attachments: [],
};

// Helper functions
const calculateSubtotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

const calculateItemsCount = (items) => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};

const calculateUniqueItemsCount = (items) => {
  return items.length;
};

const findItemIndex = (items, productId, variantId = null) => {
  return items.findIndex(item => 
    item.productId === productId && 
    (variantId ? item.variantId === variantId : true)
  );
};

const validateItem = (item) => {
  const errors = [];
  
  if (!item.productId) {
    errors.push('Product ID is required');
  }
  
  if (!item.name) {
    errors.push('Product name is required');
  }
  
  if (!item.price || item.price <= 0) {
    errors.push('Valid price is required');
  }
  
  if (!item.quantity || item.quantity <= 0) {
    errors.push('Valid quantity is required');
  }
  
  if (item.quantity > 99) {
    errors.push('Quantity cannot exceed 99');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

const validateCart = (state) => {
  const errors = [];
  const warnings = [];
  const infos = [];
  
  // Check if cart is empty
  if (state.items.length === 0) {
    infos.push('Your cart is empty');
  }
  
  // Check each item
  state.items.forEach((item, index) => {
    const validation = validateItem(item);
    if (!validation.isValid) {
      errors.push(`Item ${index + 1}: ${validation.errors.join(', ')}`);
    }
    
    // Check inventory
    if (item.inventory && item.quantity > item.inventory.available) {
      if (item.inventory.backorder) {
        warnings.push(`${item.name} is on backorder`);
      } else if (item.inventory.preorder) {
        infos.push(`${item.name} is available for preorder`);
      } else {
        errors.push(`${item.name} is out of stock`);
      }
    }
  });
  
  // Check shipping address if provided
  if (state.shippingAddress.address1) {
    if (!state.shippingAddress.isValidated) {
      warnings.push('Shipping address has not been validated');
    }
  }
  
  // Check billing address if provided
  if (state.billingAddress.address1 && !state.billingAddress.sameAsShipping) {
    if (!state.billingAddress.isValidated) {
      warnings.push('Billing address has not been validated');
    }
  }
  
  // Check payment method if selected
  if (state.payment.method && state.total > 0) {
    if (!state.payment.authorizationCode) {
      warnings.push('Payment has not been authorized');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    infos,
  };
};

// Async thunks for cart operations

// Initialize cart
export const initializeCart = createAsyncThunk(
  'cart/initialize',
  async ({ customerId = null, type = 'shopping', deviceInfo = {} } = {}, { rejectWithValue }) => {
    try {
      // Generate cart ID
      const cartId = uuidv4();
      
      // Try to load existing cart from storage
      const savedCart = await getCartFromStorage({ customerId, deviceInfo });
      
      if (savedCart) {
        return {
          ...savedCart,
          id: savedCart.id || cartId,
          metadata: {
            ...savedCart.metadata,
            restoredAt: Date.now(),
          },
        };
      }
      
      // Create new cart
      return {
        id: cartId,
        type,
        metadata: {
          createdAt: Date.now(),
          updatedAt: Date.now(),
          expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
          version: 1,
          device: deviceInfo.device,
          ip: deviceInfo.ip,
          userAgent: deviceInfo.userAgent,
          referrer: deviceInfo.referrer,
          landingPage: deviceInfo.landingPage,
          utmParams: deviceInfo.utmParams,
        },
        sync: {
          synced: false,
          pending: true,
        },
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Add item to cart
export const addToCart = createAsyncThunk(
  'cart/addItem',
  async ({ 
    product, 
    quantity = 1, 
    variant = null,
    options = {},
    metadata = {},
    deviceInfo = {},
  }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      // Validate product
      if (!product || !product.id) {
        throw new Error('Invalid product');
      }
      
      // Validate quantity
      if (quantity <= 0) {
        throw new Error('Quantity must be greater than 0');
      }
      
      if (quantity > 99) {
        throw new Error('Quantity cannot exceed 99');
      }
      
      // Check inventory
      const inventoryCheck = await checkInventory({
        productId: product.id,
        variantId: variant?.id,
        quantity,
      });
      
      if (!inventoryCheck.available) {
        if (inventoryCheck.backorder) {
          // Allow backorder with warning
          dispatch(setCartWarning(`${product.name} is on backorder and will ship when available`));
        } else if (inventoryCheck.preorder) {
          // Allow preorder with info
          dispatch(setCartInfo(`${product.name} is available for preorder`));
        } else {
          throw new Error(`${product.name} is out of stock`);
        }
      }
      
      // Reserve inventory
      if (inventoryCheck.available || inventoryCheck.backorder || inventoryCheck.preorder) {
        await reserveInventory({
          productId: product.id,
          variantId: variant?.id,
          quantity,
          cartId: state.id,
        });
      }
      
      // Calculate item price
      let price = product.price;
      let compareAtPrice = product.compareAtPrice;
      let cost = product.cost;
      
      // Apply variant pricing
      if (variant) {
        price = variant.price || price;
        compareAtPrice = variant.compareAtPrice || compareAtPrice;
        cost = variant.cost || cost;
      }
      
      // Apply options pricing
      if (options) {
        Object.values(options).forEach(option => {
          if (option.price) {
            price += option.price;
          }
        });
      }
      
      // Create item object
      const item = {
        id: uuidv4(),
        productId: product.id,
        variantId: variant?.id || null,
        sku: variant?.sku || product.sku,
        name: product.name,
        variantName: variant?.name,
        description: product.description,
        image: variant?.image || product.image,
        price,
        compareAtPrice,
        cost,
        quantity,
        options,
        metadata: {
          ...metadata,
          addedAt: Date.now(),
        },
        inventory: inventoryCheck,
        taxable: product.taxable !== false,
        taxClass: product.taxClass,
        shipping: {
          weight: product.weight,
          weightUnit: product.weightUnit,
          dimensions: product.dimensions,
          requiresShipping: product.requiresShipping !== false,
          shippingClass: product.shippingClass,
        },
        digital: product.digital || false,
        downloadable: product.downloadable || false,
        downloadableUrls: product.downloadableUrls,
        subscription: product.subscription || null,
        giftWrappable: product.giftWrappable || false,
        giftWrap: null,
        giftMessage: null,
        bundle: product.bundle || null,
        bundleItems: product.bundleItems || [],
        customizations: [],
      };
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'item_added',
        item,
        timestamp: Date.now(),
      }));
      
      return { item, quantity };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Remove item from cart
export const removeFromCart = createAsyncThunk(
  'cart/removeItem',
  async ({ itemId, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      const item = state.items.find(i => i.id === itemId);
      
      if (!item) {
        throw new Error('Item not found in cart');
      }
      
      // Release inventory
      await releaseInventory({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        cartId: state.id,
      });
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'item_removed',
        item,
        timestamp: Date.now(),
      }));
      
      return { itemId };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Update item quantity
export const updateItemQuantity = createAsyncThunk(
  'cart/updateQuantity',
  async ({ itemId, quantity, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      const item = state.items.find(i => i.id === itemId);
      
      if (!item) {
        throw new Error('Item not found in cart');
      }
      
      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        return dispatch(removeFromCart({ itemId, deviceInfo })).unwrap();
      }
      
      if (quantity > 99) {
        throw new Error('Quantity cannot exceed 99');
      }
      
      // Calculate quantity difference
      const difference = quantity - item.quantity;
      
      if (difference > 0) {
        // Check inventory for additional quantity
        const inventoryCheck = await checkInventory({
          productId: item.productId,
          variantId: item.variantId,
          quantity: difference,
        });
        
        if (!inventoryCheck.available && !inventoryCheck.backorder && !inventoryCheck.preorder) {
          throw new Error(`Only ${item.inventory.available} available`);
        }
        
        // Reserve additional inventory
        await reserveInventory({
          productId: item.productId,
          variantId: item.variantId,
          quantity: difference,
          cartId: state.id,
        });
      } else if (difference < 0) {
        // Release excess inventory
        await releaseInventory({
          productId: item.productId,
          variantId: item.variantId,
          quantity: Math.abs(difference),
          cartId: state.id,
        });
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'quantity_updated',
        item,
        oldQuantity: item.quantity,
        newQuantity: quantity,
        timestamp: Date.now(),
      }));
      
      return { itemId, quantity };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Clear cart
export const clearCart = createAsyncThunk(
  'cart/clear',
  async ({ deviceInfo = {} } = {}, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      // Release all inventory
      for (const item of state.items) {
        await releaseInventory({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
          cartId: state.id,
        });
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'cart_cleared',
        items: state.items,
        timestamp: Date.now(),
      }));
      
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Apply coupon
export const applyCoupon = createAsyncThunk(
  'cart/applyCoupon',
  async ({ code, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      // Validate coupon
      const validation = await validateCoupon({
        code,
        subtotal: state.subtotal,
        items: state.items,
        customer: state.customer,
      });
      
      if (!validation.valid) {
        throw new Error(validation.message || 'Invalid coupon code');
      }
      
      // Calculate discount
      const discount = await calculateDiscount({
        type: validation.type,
        value: validation.value,
        subtotal: state.subtotal,
        items: state.items,
      });
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'coupon_applied',
        code,
        discount,
        timestamp: Date.now(),
      }));
      
      return {
        coupon: validation,
        discount,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Remove coupon
export const removeCoupon = createAsyncThunk(
  'cart/removeCoupon',
  async ({ code, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      const coupon = state.coupons.applied.find(c => c.code === code);
      
      if (!coupon) {
        throw new Error('Coupon not found');
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'coupon_removed',
        code,
        timestamp: Date.now(),
      }));
      
      return { code };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Apply gift card
export const applyGiftCard = createAsyncThunk(
  'cart/applyGiftCard',
  async ({ code, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      // Validate gift card
      const validation = await validateGiftCard({
        code,
        amount: state.total,
      });
      
      if (!validation.valid) {
        throw new Error(validation.message || 'Invalid gift card');
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'gift_card_applied',
        code,
        balance: validation.balance,
        timestamp: Date.now(),
      }));
      
      return {
        giftCard: validation,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Remove gift card
export const removeGiftCard = createAsyncThunk(
  'cart/removeGiftCard',
  async ({ code, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      const giftCard = state.giftCards.applied.find(g => g.code === code);
      
      if (!giftCard) {
        throw new Error('Gift card not found');
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'gift_card_removed',
        code,
        timestamp: Date.now(),
      }));
      
      return { code };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Apply loyalty points
export const applyLoyaltyPoints = createAsyncThunk(
  'cart/applyLoyaltyPoints',
  async ({ points, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      // Calculate points value
      const value = await calculateLoyaltyPoints({
        points,
        rate: state.loyalty.rate,
        total: state.total,
      });
      
      if (value > state.total) {
        throw new Error('Points value exceeds cart total');
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'loyalty_points_applied',
        points,
        value,
        timestamp: Date.now(),
      }));
      
      return { points, value };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Remove loyalty points
export const removeLoyaltyPoints = createAsyncThunk(
  'cart/removeLoyaltyPoints',
  async (_, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'loyalty_points_removed',
        points: state.loyalty.applied,
        timestamp: Date.now(),
      }));
      
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Update shipping address
export const updateShippingAddress = createAsyncThunk(
  'cart/updateShippingAddress',
  async ({ address, validate = true, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      let validatedAddress = address;
      
      if (validate) {
        // Validate address
        const validation = await validateAddress(address);
        validatedAddress = {
          ...address,
          isValidated: validation.valid,
          validationMessage: validation.message,
        };
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'shipping_address_updated',
        address: validatedAddress,
        timestamp: Date.now(),
      }));
      
      return validatedAddress;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Update billing address
export const updateBillingAddress = createAsyncThunk(
  'cart/updateBillingAddress',
  async ({ address, sameAsShipping = false, validate = true, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      let validatedAddress = address;
      
      if (validate && !sameAsShipping) {
        // Validate address
        const validation = await validateAddress(address);
        validatedAddress = {
          ...address,
          isValidated: validation.valid,
          validationMessage: validation.message,
        };
      }
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'billing_address_updated',
        address: validatedAddress,
        sameAsShipping,
        timestamp: Date.now(),
      }));
      
      return { address: validatedAddress, sameAsShipping };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Update shipping method
export const updateShippingMethod = createAsyncThunk(
  'cart/updateShippingMethod',
  async ({ method, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      // Calculate shipping
      const shipping = await calculateShipping({
        method,
        address: state.shippingAddress,
        items: state.items,
        subtotal: state.subtotal,
      });
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'shipping_method_updated',
        method,
        shipping,
        timestamp: Date.now(),
      }));
      
      return shipping;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Calculate taxes
export const calculateCartTaxes = createAsyncThunk(
  'cart/calculateTaxes',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().cart;
      
      const tax = await calculateTax({
        items: state.items,
        subtotal: state.subtotal,
        shipping: state.shipping.amount,
        address: state.shippingAddress,
        customer: state.customer,
      });
      
      return tax;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Estimate delivery
export const estimateCartDelivery = createAsyncThunk(
  'cart/estimateDelivery',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().cart;
      
      const estimate = await estimateDelivery({
        address: state.shippingAddress,
        items: state.items,
        method: state.shipping.method,
      });
      
      return estimate;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Sync cart with server
export const syncCart = createAsyncThunk(
  'cart/sync',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().cart;
      
      const syncedCart = await syncCartWithServer(state);
      
      return syncedCart;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Save cart
export const saveCart = createAsyncThunk(
  'cart/save',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().cart;
      
      await saveCartToStorage(state);
      
      return { savedAt: Date.now() };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Track abandoned cart
export const trackAbandoned = createAsyncThunk(
  'cart/trackAbandoned',
  async (_, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      const tracking = await trackAbandonedCart(state);
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'cart_abandoned',
        tracking,
        timestamp: Date.now(),
      }));
      
      return tracking;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Send cart reminder
export const sendReminder = createAsyncThunk(
  'cart/sendReminder',
  async ({ type = 'email', deviceInfo = {} } = {}, { getState, rejectWithValue, dispatch }) => {
    try {
      const state = getState().cart;
      
      const reminder = await sendCartReminder({
        cart: state,
        type,
        deviceInfo,
      });
      
      // Add analytics event
      dispatch(addCartEvent({
        type: 'reminder_sent',
        reminder,
        timestamp: Date.now(),
      }));
      
      return reminder;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Get cart analytics
export const fetchCartAnalytics = createAsyncThunk(
  'cart/fetchAnalytics',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().cart;
      
      const analytics = await getCartAnalytics(state.id);
      
      return analytics;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Cart slice
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Set cart type
    setCartType: (state, action) => {
      state.type = action.payload;
    },
    
    // Set cart name
    setCartName: (state, action) => {
      state.name = action.payload;
    },
    
    // Update customer
    updateCustomer: (state, action) => {
      state.customer = { ...state.customer, ...action.payload };
    },
    
    // Set customer as logged in
    setCustomerLoggedIn: (state, action) => {
      state.customer = {
        ...state.customer,
        ...action.payload,
        isGuest: false,
      };
    },
    
    // Update metadata
    updateMetadata: (state, action) => {
      state.metadata = { ...state.metadata, ...action.payload };
    },
    
    // Set shipping address
    setShippingAddress: (state, action) => {
      state.shippingAddress = { ...state.shippingAddress, ...action.payload };
    },
    
    // Set billing address
    setBillingAddress: (state, action) => {
      if (action.payload.sameAsShipping !== undefined) {
        state.billingAddress.sameAsShipping = action.payload.sameAsShipping;
      }
      if (!action.payload.sameAsShipping && action.payload.address) {
        state.billingAddress = { ...state.billingAddress, ...action.payload.address };
      }
    },
    
    // Set shipping method
    setShippingMethod: (state, action) => {
      state.shipping.method = action.payload.method;
      state.shipping.methodId = action.payload.methodId;
      state.shipping.carrier = action.payload.carrier;
      state.shipping.service = action.payload.service;
    },
    
    // Set payment method
    setPaymentMethod: (state, action) => {
      state.payment.method = action.payload.method;
      state.payment.methodId = action.payload.methodId;
      state.payment.provider = action.payload.provider;
    },
    
    // Set payment details
    setPaymentDetails: (state, action) => {
      state.payment.details = { ...state.payment.details, ...action.payload };
    },
    
    // Set payment authorization
    setPaymentAuthorization: (state, action) => {
      state.payment.authorizationCode = action.payload.authorizationCode;
      state.payment.transactionId = action.payload.transactionId;
      state.payment.status = 'authorized';
    },
    
    // Set payment capture
    setPaymentCapture: (state, action) => {
      state.payment.captured = true;
      state.payment.status = 'captured';
    },
    
    // Set payment refund
    setPaymentRefund: (state, action) => {
      state.payment.refunded = true;
      state.payment.refundAmount = action.payload.amount;
      state.payment.status = 'refunded';
    },
    
    // Set checkout stage
    setCheckoutStage: (state, action) => {
      state.checkout.stage = action.payload;
      if (action.payload === 'started') {
        state.checkout.startedAt = Date.now();
      } else if (action.payload === 'complete') {
        state.checkout.completed = true;
        state.checkout.completedAt = Date.now();
        state.analytics.converted = true;
        state.analytics.convertedAt = Date.now();
      }
    },
    
    // Set checkout completed
    setCheckoutCompleted: (state, action) => {
      state.checkout.completed = true;
      state.checkout.completedAt = Date.now();
      state.analytics.converted = true;
      state.analytics.convertedAt = Date.now();
    },
    
    // Set cart validation
    setCartValidation: (state, action) => {
      state.validation = { ...state.validation, ...action.payload };
    },
    
    // Add validation error
    addValidationError: (state, action) => {
      if (!state.validation.errors.includes(action.payload)) {
        state.validation.errors.push(action.payload);
      }
      state.validation.isValid = state.validation.errors.length === 0;
    },
    
    // Add validation warning
    addValidationWarning: (state, action) => {
      if (!state.validation.warnings.includes(action.payload)) {
        state.validation.warnings.push(action.payload);
      }
    },
    
    // Add validation info
    addValidationInfo: (state, action) => {
      if (!state.validation.infos.includes(action.payload)) {
        state.validation.infos.push(action.payload);
      }
    },
    
    // Clear validation
    clearValidation: (state) => {
      state.validation = {
        isValid: true,
        errors: [],
        warnings: [],
        infos: [],
      };
    },
    
    // Set cart warning
    setCartWarning: (state, action) => {
      state.ui.warning = action.payload;
    },
    
    // Set cart info
    setCartInfo: (state, action) => {
      state.ui.info = action.payload;
    },
    
    // Set cart error
    setCartError: (state, action) => {
      state.ui.error = action.payload;
    },
    
    // Clear cart error
    clearCartError: (state) => {
      state.ui.error = null;
    },
    
    // Set loading state
    setLoading: (state, action) => {
      state.ui.loading = action.payload;
    },
    
    // Set saving state
    setSaving: (state, action) => {
      state.ui.saving = action.payload;
    },
    
    // Set validating state
    setValidating: (state, action) => {
      state.ui.validating = action.payload;
    },
    
    // Set calculating state
    setCalculating: (state, action) => {
      state.ui.calculating = action.payload;
    },
    
    // Add cart event
    addCartEvent: (state, action) => {
      state.history.unshift({
        ...action.payload,
        id: uuidv4(),
      });
      // Keep only last 100 events
      if (state.history.length > 100) {
        state.history = state.history.slice(0, 100);
      }
    },
    
    // Add cart note
    addCartNote: (state, action) => {
      state.notes.push({
        ...action.payload,
        id: uuidv4(),
        createdAt: Date.now(),
      });
    },
    
    // Remove cart note
    removeCartNote: (state, action) => {
      state.notes = state.notes.filter(note => note.id !== action.payload);
    },
    
    // Add cart tag
    addCartTag: (state, action) => {
      if (!state.tags.includes(action.payload)) {
        state.tags.push(action.payload);
      }
    },
    
    // Remove cart tag
    removeCartTag: (state, action) => {
      state.tags = state.tags.filter(tag => tag !== action.payload);
    },
    
    // Add attachment
    addAttachment: (state, action) => {
      state.attachments.push({
        ...action.payload,
        id: uuidv4(),
        uploadedAt: Date.now(),
      });
    },
    
    // Remove attachment
    removeAttachment: (state, action) => {
      state.attachments = state.attachments.filter(att => att.id !== action.payload);
    },
    
    // Set abandoned status
    setAbandoned: (state, action) => {
      state.abandoned.isAbandoned = true;
      state.abandoned.abandonedAt = Date.now();
      state.analytics.abandoned = true;
      state.analytics.abandonedAt = Date.now();
    },
    
    // Set recovered status
    setRecovered: (state, action) => {
      state.abandoned.recovered = true;
      state.abandoned.recoveredAt = Date.now();
      state.analytics.recovered = true;
      state.analytics.recoveredAt = Date.now();
      state.recovery.used = true;
      state.recovery.usedAt = Date.now();
    },
    
    // Set recovery code
    setRecoveryCode: (state, action) => {
      state.recovery.code = action.payload.code;
      state.recovery.url = action.payload.url;
      state.recovery.expiresAt = action.payload.expiresAt;
    },
    
    // Set sync status
    setSyncStatus: (state, action) => {
      state.sync = { ...state.sync, ...action.payload };
    },
    
    // Add sync conflict
    addSyncConflict: (state, action) => {
      state.sync.conflicts.push({
        ...action.payload,
        id: uuidv4(),
        timestamp: Date.now(),
      });
    },
    
    // Clear sync conflicts
    clearSyncConflicts: (state) => {
      state.sync.conflicts = [];
    },
    
    // Reset cart
    resetCart: () => initialState,
    
    // Clear cart (local only)
    clearLocalCart: (state) => {
      state.items = [];
      state.itemsCount = 0;
      state.uniqueItemsCount = 0;
      state.subtotal = 0;
      state.total = 0;
      state.grandTotal = 0;
      state.discounts.total = 0;
      state.discounts.applied = [];
      state.coupons.applied = [];
      state.giftCards.applied = [];
      state.loyalty.points = 0;
      state.loyalty.totalDiscount = 0;
      state.storeCredit.applied = 0;
      state.tax.amount = 0;
      state.shipping.amount = 0;
      state.updatedAt = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      // Initialize cart
      .addCase(initializeCart.pending, (state) => {
        state.ui.loading = true;
      })
      .addCase(initializeCart.fulfilled, (state, action) => {
        state.ui.loading = false;
        return { ...state, ...action.payload };
      })
      .addCase(initializeCart.rejected, (state, action) => {
        state.ui.loading = false;
        state.ui.error = action.payload;
      })
      
      // Add to cart
      .addCase(addToCart.pending, (state) => {
        state.ui.loading = true;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        const { item, quantity } = action.payload;
        
        // Check if item already exists
        const existingIndex = findItemIndex(
          state.items, 
          item.productId, 
          item.variantId
        );
        
        if (existingIndex >= 0) {
          // Update existing item
          state.items[existingIndex].quantity += quantity;
        } else {
          // Add new item
          state.items.push(item);
        }
        
        // Recalculate totals
        state.subtotal = calculateSubtotal(state.items);
        state.itemsCount = calculateItemsCount(state.items);
        state.uniqueItemsCount = calculateUniqueItemsCount(state.items);
        
        // Update validation
        const validation = validateCart(state);
        state.validation = validation;
        
        state.ui.loading = false;
        state.ui.success = 'Item added to cart';
        state.metadata.updatedAt = Date.now();
        state.sync.synced = false;
        state.sync.pending = true;
        
        // Update analytics
        state.analytics.items = state.itemsCount;
        state.analytics.value = state.subtotal;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.ui.loading = false;
        state.ui.error = action.payload;
      })
      
      // Remove from cart
      .addCase(removeFromCart.pending, (state) => {
        state.ui.loading = true;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        const { itemId } = action.payload;
        
        state.items = state.items.filter(item => item.id !== itemId);
        
        // Recalculate totals
        state.subtotal = calculateSubtotal(state.items);
        state.itemsCount = calculateItemsCount(state.items);
        state.uniqueItemsCount = calculateUniqueItemsCount(state.items);
        
        // Update validation
        const validation = validateCart(state);
        state.validation = validation;
        
        state.ui.loading = false;
        state.ui.success = 'Item removed from cart';
        state.metadata.updatedAt = Date.now();
        state.sync.synced = false;
        state.sync.pending = true;
        
        // Update analytics
        state.analytics.items = state.itemsCount;
        state.analytics.value = state.subtotal;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.ui.loading = false;
        state.ui.error = action.payload;
      })
      
      // Update quantity
      .addCase(updateItemQuantity.pending, (state) => {
        state.ui.loading = true;
      })
      .addCase(updateItemQuantity.fulfilled, (state, action) => {
        const { itemId, quantity } = action.payload;
        
        const itemIndex = state.items.findIndex(item => item.id === itemId);
        if (itemIndex >= 0) {
          state.items[itemIndex].quantity = quantity;
        }
        
        // Recalculate totals
        state.subtotal = calculateSubtotal(state.items);
        state.itemsCount = calculateItemsCount(state.items);
        
        // Update validation
        const validation = validateCart(state);
        state.validation = validation;
        
        state.ui.loading = false;
        state.ui.success = 'Quantity updated';
        state.metadata.updatedAt = Date.now();
        state.sync.synced = false;
        state.sync.pending = true;
        
        // Update analytics
        state.analytics.items = state.itemsCount;
        state.analytics.value = state.subtotal;
      })
      .addCase(updateItemQuantity.rejected, (state, action) => {
        state.ui.loading = false;
        state.ui.error = action.payload;
      })
      
      // Clear cart
      .addCase(clearCart.pending, (state) => {
        state.ui.loading = true;
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.items = [];
        state.itemsCount = 0;
        state.uniqueItemsCount = 0;
        state.subtotal = 0;
        state.total = 0;
        state.grandTotal = 0;
        state.discounts.total = 0;
        state.discounts.applied = [];
        state.coupons.applied = [];
        state.giftCards.applied = [];
        state.loyalty.points = 0;
        state.loyalty.totalDiscount = 0;
        state.storeCredit.applied = 0;
        state.tax.amount = 0;
        state.shipping.amount = 0;
        
        state.ui.loading = false;
        state.ui.success = 'Cart cleared';
        state.metadata.updatedAt = Date.now();
        state.sync.synced = false;
        state.sync.pending = true;
        
        // Update analytics
        state.analytics.items = 0;
        state.analytics.value = 0;
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.ui.loading = false;
        state.ui.error = action.payload;
      })
      
      // Apply coupon
      .addCase(applyCoupon.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(applyCoupon.fulfilled, (state, action) => {
        const { coupon, discount } = action.payload;
        
        state.coupons.applied.push(coupon);
        state.discounts.applied.push({
          type: 'coupon',
          source: coupon,
          amount: discount.amount,
        });
        state.discounts.total += discount.amount;
        
        // Recalculate totals
        state.total = state.subtotal - state.discounts.total;
        state.grandTotal = state.total + state.tax.amount + state.shipping.amount;
        
        state.ui.calculating = false;
        state.ui.success = 'Coupon applied';
        state.metadata.updatedAt = Date.now();
      })
      .addCase(applyCoupon.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Remove coupon
      .addCase(removeCoupon.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(removeCoupon.fulfilled, (state, action) => {
        const { code } = action.payload;
        
        state.coupons.applied = state.coupons.applied.filter(c => c.code !== code);
        state.discounts.applied = state.discounts.applied.filter(
          d => !(d.type === 'coupon' && d.source.code === code)
        );
        
        // Recalculate total discounts
        state.discounts.total = state.discounts.applied.reduce(
          (sum, d) => sum + d.amount, 0
        );
        
        // Recalculate totals
        state.total = state.subtotal - state.discounts.total;
        state.grandTotal = state.total + state.tax.amount + state.shipping.amount;
        
        state.ui.calculating = false;
        state.ui.success = 'Coupon removed';
        state.metadata.updatedAt = Date.now();
      })
      .addCase(removeCoupon.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Apply gift card
      .addCase(applyGiftCard.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(applyGiftCard.fulfilled, (state, action) => {
        const { giftCard } = action.payload;
        
        state.giftCards.applied.push(giftCard);
        state.giftCards.totalAmount += Math.min(giftCard.balance, state.total);
        state.giftCards.remainingBalance = giftCard.balance - state.giftCards.totalAmount;
        
        // Recalculate totals
        state.total = state.subtotal - state.discounts.total;
        state.amountDue = Math.max(0, state.total - state.giftCards.totalAmount);
        state.grandTotal = state.amountDue + state.tax.amount + state.shipping.amount;
        
        state.ui.calculating = false;
        state.ui.success = 'Gift card applied';
        state.metadata.updatedAt = Date.now();
      })
      .addCase(applyGiftCard.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Remove gift card
      .addCase(removeGiftCard.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(removeGiftCard.fulfilled, (state, action) => {
        const { code } = action.payload;
        
        const removedCard = state.giftCards.applied.find(g => g.code === code);
        state.giftCards.applied = state.giftCards.applied.filter(g => g.code !== code);
        state.giftCards.totalAmount -= removedCard.balance;
        
        // Recalculate totals
        state.total = state.subtotal - state.discounts.total;
        state.amountDue = Math.max(0, state.total - state.giftCards.totalAmount);
        state.grandTotal = state.amountDue + state.tax.amount + state.shipping.amount;
        
        state.ui.calculating = false;
        state.ui.success = 'Gift card removed';
        state.metadata.updatedAt = Date.now();
      })
      .addCase(removeGiftCard.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Apply loyalty points
      .addCase(applyLoyaltyPoints.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(applyLoyaltyPoints.fulfilled, (state, action) => {
        const { points, value } = action.payload;
        
        state.loyalty.points = points;
        state.loyalty.totalDiscount = value;
        state.discounts.applied.push({
          type: 'loyalty',
          points,
          amount: value,
        });
        state.discounts.total += value;
        
        // Recalculate totals
        state.total = state.subtotal - state.discounts.total;
        state.grandTotal = state.total + state.tax.amount + state.shipping.amount;
        
        state.ui.calculating = false;
        state.ui.success = 'Loyalty points applied';
        state.metadata.updatedAt = Date.now();
      })
      .addCase(applyLoyaltyPoints.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Remove loyalty points
      .addCase(removeLoyaltyPoints.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(removeLoyaltyPoints.fulfilled, (state) => {
        state.discounts.applied = state.discounts.applied.filter(
          d => d.type !== 'loyalty'
        );
        state.discounts.total -= state.loyalty.totalDiscount;
        state.loyalty.points = 0;
        state.loyalty.totalDiscount = 0;
        
        // Recalculate totals
        state.total = state.subtotal - state.discounts.total;
        state.grandTotal = state.total + state.tax.amount + state.shipping.amount;
        
        state.ui.calculating = false;
        state.ui.success = 'Loyalty points removed';
        state.metadata.updatedAt = Date.now();
      })
      .addCase(removeLoyaltyPoints.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Update shipping address
      .addCase(updateShippingAddress.pending, (state) => {
        state.ui.validating = true;
      })
      .addCase(updateShippingAddress.fulfilled, (state, action) => {
        state.shippingAddress = { ...state.shippingAddress, ...action.payload };
        
        // Clear shipping method if address changed significantly
        if (state.shippingAddress.postalCode !== action.payload.postalCode ||
            state.shippingAddress.country !== action.payload.country) {
          state.shipping.method = null;
          state.shipping.methodId = null;
          state.shipping.amount = 0;
        }
        
        state.ui.validating = false;
        state.metadata.updatedAt = Date.now();
      })
      .addCase(updateShippingAddress.rejected, (state, action) => {
        state.ui.validating = false;
        state.ui.error = action.payload;
      })
      
      // Update billing address
      .addCase(updateBillingAddress.pending, (state) => {
        state.ui.validating = true;
      })
      .addCase(updateBillingAddress.fulfilled, (state, action) => {
        state.billingAddress.sameAsShipping = action.payload.sameAsShipping;
        if (!action.payload.sameAsShipping) {
          state.billingAddress = { ...state.billingAddress, ...action.payload.address };
        }
        
        state.ui.validating = false;
        state.metadata.updatedAt = Date.now();
      })
      .addCase(updateBillingAddress.rejected, (state, action) => {
        state.ui.validating = false;
        state.ui.error = action.payload;
      })
      
      // Update shipping method
      .addCase(updateShippingMethod.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(updateShippingMethod.fulfilled, (state, action) => {
        state.shipping.amount = action.payload.amount;
        state.shipping.estimatedDays = action.payload.estimatedDays;
        state.shipping.estimatedDate = action.payload.estimatedDate;
        
        // Recalculate totals
        state.grandTotal = state.total + state.tax.amount + state.shipping.amount;
        
        state.ui.calculating = false;
        state.metadata.updatedAt = Date.now();
      })
      .addCase(updateShippingMethod.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Calculate taxes
      .addCase(calculateCartTaxes.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(calculateCartTaxes.fulfilled, (state, action) => {
        state.tax = action.payload;
        
        // Recalculate totals
        if (state.tax.included) {
          state.subtotalWithTax = state.subtotal;
          state.totalWithTax = state.total;
        } else {
          state.totalWithTax = state.total + state.tax.amount;
        }
        state.grandTotal = state.totalWithTax + state.shipping.amount;
        
        state.ui.calculating = false;
        state.metadata.updatedAt = Date.now();
      })
      .addCase(calculateCartTaxes.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Estimate delivery
      .addCase(estimateCartDelivery.pending, (state) => {
        state.ui.calculating = true;
      })
      .addCase(estimateCartDelivery.fulfilled, (state, action) => {
        state.shipping.estimatedDays = action.payload.days;
        state.shipping.estimatedDate = action.payload.date;
        
        state.ui.calculating = false;
      })
      .addCase(estimateCartDelivery.rejected, (state, action) => {
        state.ui.calculating = false;
        state.ui.error = action.payload;
      })
      
      // Sync cart
      .addCase(syncCart.pending, (state) => {
        state.sync.pending = true;
      })
      .addCase(syncCart.fulfilled, (state, action) => {
        // Merge synced cart with local state
        if (action.payload) {
          // Handle conflicts
          if (action.payload.conflicts) {
            state.sync.conflicts = action.payload.conflicts;
          } else {
            state.items = action.payload.items || state.items;
            state.coupons = action.payload.coupons || state.coupons;
            state.giftCards = action.payload.giftCards || state.giftCards;
            state.loyalty = action.payload.loyalty || state.loyalty;
            
            // Recalculate totals
            state.subtotal = calculateSubtotal(state.items);
            state.itemsCount = calculateItemsCount(state.items);
            state.uniqueItemsCount = calculateUniqueItemsCount(state.items);
          }
        }
        
        state.sync.synced = true;
        state.sync.syncedAt = Date.now();
        state.sync.pending = false;
        state.sync.lastSyncError = null;
      })
      .addCase(syncCart.rejected, (state, action) => {
        state.sync.pending = false;
        state.sync.lastSyncError = action.payload;
      })
      
      // Save cart
      .addCase(saveCart.pending, (state) => {
        state.ui.saving = true;
      })
      .addCase(saveCart.fulfilled, (state, action) => {
        state.ui.saving = false;
        state.metadata.savedAt = action.payload.savedAt;
      })
      .addCase(saveCart.rejected, (state, action) => {
        state.ui.saving = false;
        state.ui.error = action.payload;
      })
      
      // Track abandoned
      .addCase(trackAbandoned.fulfilled, (state, action) => {
        state.abandoned.isAbandoned = true;
        state.abandoned.abandonedAt = action.payload.timestamp;
        state.analytics.abandoned = true;
        state.analytics.abandonedAt = action.payload.timestamp;
      })
      
      // Send reminder
      .addCase(sendReminder.fulfilled, (state, action) => {
        state.abandoned.reminderSent = true;
        state.abandoned.reminderCount += 1;
        state.abandoned.lastReminderAt = Date.now();
        state.analytics.reminders.push(action.payload);
        state.analytics.remindersSent += 1;
        state.analytics.lastReminderAt = Date.now();
      })
      
      // Fetch analytics
      .addCase(fetchCartAnalytics.fulfilled, (state, action) => {
        state.analytics = { ...state.analytics, ...action.payload };
      });
  },
});

// Export actions
export const {
  setCartType,
  setCartName,
  updateCustomer,
  setCustomerLoggedIn,
  updateMetadata,
  setShippingAddress,
  setBillingAddress,
  setShippingMethod,
  setPaymentMethod,
  setPaymentDetails,
  setPaymentAuthorization,
  setPaymentCapture,
  setPaymentRefund,
  setCheckoutStage,
  setCheckoutCompleted,
  setCartValidation,
  addValidationError,
  addValidationWarning,
  addValidationInfo,
  clearValidation,
  setCartWarning,
  setCartInfo,
  setCartError,
  clearCartError,
  setLoading,
  setSaving,
  setValidating,
  setCalculating,
  addCartEvent,
  addCartNote,
  removeCartNote,
  addCartTag,
  removeCartTag,
  addAttachment,
  removeAttachment,
  setAbandoned,
  setRecovered,
  setRecoveryCode,
  setSyncStatus,
  addSyncConflict,
  clearSyncConflicts,
  resetCart,
  clearLocalCart,
} = cartSlice.actions;

// Selectors
export const selectCart = (state) => state.cart;
export const selectCartId = (state) => state.cart.id;
export const selectCartType = (state) => state.cart.type;
export const selectCartItems = (state) => state.cart.items;
export const selectItemsCount = (state) => state.cart.itemsCount;
export const selectUniqueItemsCount = (state) => state.cart.uniqueItemsCount;
export const selectSubtotal = (state) => state.cart.subtotal;
export const selectTax = (state) => state.cart.tax;
export const selectTaxAmount = (state) => state.cart.tax.amount;
export const selectShipping = (state) => state.cart.shipping;
export const selectShippingAmount = (state) => state.cart.shipping.amount;
export const selectDiscounts = (state) => state.cart.discounts;
export const selectDiscountTotal = (state) => state.cart.discounts.total;
export const selectCoupons = (state) => state.cart.coupons;
export const selectGiftCards = (state) => state.cart.giftCards;
export const selectLoyalty = (state) => state.cart.loyalty;
export const selectStoreCredit = (state) => state.cart.storeCredit;
export const selectTotal = (state) => state.cart.total;
export const selectGrandTotal = (state) => state.cart.grandTotal;
export const selectAmountDue = (state) => state.cart.amountDue;
export const selectCurrency = (state) => state.cart.currency;
export const selectCustomer = (state) => state.cart.customer;
export const selectShippingAddress = (state) => state.cart.shippingAddress;
export const selectBillingAddress = (state) => state.cart.billingAddress;
export const selectPayment = (state) => state.cart.payment;
export const selectCheckout = (state) => state.cart.checkout;
export const selectCheckoutStage = (state) => state.cart.checkout.stage;
export const selectCheckoutCompleted = (state) => state.cart.checkout.completed;
export const selectValidation = (state) => state.cart.validation;
export const selectCartIsValid = (state) => state.cart.validation.isValid;
export const selectCartErrors = (state) => state.cart.validation.errors;
export const selectCartWarnings = (state) => state.cart.validation.warnings;
export const selectCartInfos = (state) => state.cart.validation.infos;
export const selectCartMetadata = (state) => state.cart.metadata;
export const selectCartSync = (state) => state.cart.sync;
export const selectCartUi = (state) => state.cart.ui;
export const selectCartLoading = (state) => state.cart.ui.loading;
export const selectCartError = (state) => state.cart.ui.error;
export const selectCartAnalytics = (state) => state.cart.analytics;
export const selectCartAbandoned = (state) => state.cart.abandoned;
export const selectCartRecovery = (state) => state.cart.recovery;
export const selectCartHistory = (state) => state.cart.history;
export const selectCartNotes = (state) => state.cart.notes;
export const selectCartTags = (state) => state.cart.tags;
export const selectCartAttachments = (state) => state.cart.attachments;

// Memoized selectors
export const selectCartSummary = createSelector(
  [
    selectItemsCount,
    selectSubtotal,
    selectTaxAmount,
    selectShippingAmount,
    selectDiscountTotal,
    selectGrandTotal,
    selectCurrency,
  ],
  (itemsCount, subtotal, tax, shipping, discount, total, currency) => ({
    itemsCount,
    subtotal,
    tax,
    shipping,
    discount,
    total,
    currency,
  })
);

export const selectCartItemsWithDetails = createSelector(
  [selectCartItems],
  (items) => items.map(item => ({
    ...item,
    total: item.price * item.quantity,
    formattedPrice: formatCurrency(item.price),
    formattedTotal: formatCurrency(item.price * item.quantity),
  }))
);

export const selectCartByProductId = createSelector(
  [selectCartItems, (_, productId) => productId],
  (items, productId) => items.find(item => item.productId === productId)
);

export const selectCartItemQuantity = createSelector(
  [selectCartItems, (_, productId) => productId],
  (items, productId) => {
    const item = items.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  }
);

export const selectCartTotalQuantity = createSelector(
  [selectCartItems],
  (items) => items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotalValue = createSelector(
  [selectCartItems],
  (items) => items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
);

export const selectCartAverageItemValue = createSelector(
  [selectCartTotalValue, selectItemsCount],
  (total, count) => count > 0 ? total / count : 0
);

export const selectCartHasItems = createSelector(
  [selectItemsCount],
  (count) => count > 0
);

export const selectCartIsEmpty = createSelector(
  [selectItemsCount],
  (count) => count === 0
);

export const selectCartHasDigitalItems = createSelector(
  [selectCartItems],
  (items) => items.some(item => item.digital)
);

export const selectCartHasPhysicalItems = createSelector(
  [selectCartItems],
  (items) => items.some(item => !item.digital && item.shipping?.requiresShipping)
);

export const selectCartHasSubscriptionItems = createSelector(
  [selectCartItems],
  (items) => items.some(item => item.subscription)
);

export const selectCartHasBackorderItems = createSelector(
  [selectCartItems],
  (items) => items.some(item => item.inventory?.backorder)
);

export const selectCartHasPreorderItems = createSelector(
  [selectCartItems],
  (items) => items.some(item => item.inventory?.preorder)
);

export const selectCartHasOutOfStockItems = createSelector(
  [selectCartItems],
  (items) => items.some(item => item.inventory?.outOfStock)
);

export const selectCartShippingRequired = createSelector(
  [selectCartHasPhysicalItems],
  (hasPhysical) => hasPhysical
);

export const selectCartTaxable = createSelector(
  [selectCartItems],
  (items) => items.some(item => item.taxable)
);

export const selectCartDiscountEligible = createSelector(
  [selectCartItems],
  (items) => items.some(item => !item.discount?.excluded)
);

export const selectCartGiftWrappable = createSelector(
  [selectCartItems],
  (items) => items.some(item => item.giftWrappable)
);

export const selectCartEstimatedWeight = createSelector(
  [selectCartItems],
  (items) => {
    return items.reduce((total, item) => {
      if (item.shipping?.weight) {
        return total + (item.shipping.weight * item.quantity);
      }
      return total;
    }, 0);
  }
);

export const selectCartEstimatedDimensions = createSelector(
  [selectCartItems],
  (items) => {
    // Calculate combined dimensions for shipping
    let length = 0;
    let width = 0;
    let height = 0;
    
    items.forEach(item => {
      if (item.shipping?.dimensions) {
        length = Math.max(length, item.shipping.dimensions.length);
        width = Math.max(width, item.shipping.dimensions.width);
        height += item.shipping.dimensions.height * item.quantity;
      }
    });
    
    return { length, width, height };
  }
);

export const selectCartByCategory = createSelector(
  [selectCartItems, (_, category) => category],
  (items, category) => items.filter(item => item.category === category)
);

export const selectCartByBrand = createSelector(
  [selectCartItems, (_, brand) => brand],
  (items, brand) => items.filter(item => item.brand === brand)
);

export const selectCartByPriceRange = createSelector(
  [selectCartItems, (_, min, max) => ({ min, max })],
  (items, { min, max }) => items.filter(item => item.price >= min && item.price <= max)
);

export const selectCartMostExpensiveItem = createSelector(
  [selectCartItems],
  (items) => {
    if (items.length === 0) return null;
    return items.reduce((max, item) => item.price > max.price ? item : max, items[0]);
  }
);

export const selectCartLeastExpensiveItem = createSelector(
  [selectCartItems],
  (items) => {
    if (items.length === 0) return null;
    return items.reduce((min, item) => item.price < min.price ? item : min, items[0]);
  }
);

export const selectCartSavings = createSelector(
  [selectCartItems],
  (items) => {
    return items.reduce((total, item) => {
      if (item.compareAtPrice && item.compareAtPrice > item.price) {
        return total + ((item.compareAtPrice - item.price) * item.quantity);
      }
      return total;
    }, 0);
  }
);

export const selectCartSavingsPercentage = createSelector(
  [selectCartSavings, selectSubtotal],
  (savings, subtotal) => subtotal > 0 ? (savings / subtotal) * 100 : 0
);

// Helper function for currency formatting
const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

// Export reducer
export default cartSlice.reducer;