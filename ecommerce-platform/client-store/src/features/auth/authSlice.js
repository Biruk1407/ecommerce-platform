/**
 * AUTHENTICATION FEATURE SLICE
 * Version: 3.0.0
 * Last Updated: 2024
 * Author: Enterprise Development Team
 * License: Proprietary
 * 
 * Comprehensive authentication management with support for:
 * - Multiple authentication methods (email, social, biometric, blockchain, etc.)
 * - Session management
 * - Token refresh
 * - Permission management
 * - Role-based access control
 * - Two-factor authentication
 * - Device management
 * - Security monitoring
 */

import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';
import CryptoJS from 'crypto-js';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { 
  loginWithEmail,
  loginWithPhone,
  loginWithUsername,
  registerWithEmail,
  registerWithPhone,
  registerWithUsername,
  verifyEmail,
  verifyPhone,
  verifyIdentity,
  forgotPassword,
  resetPassword,
  changePassword,
  updatePassword,
  refreshToken,
  logout as apiLogout,
  validateToken,
  getPermissions,
  getRoles,
  getUserProfile,
  updateUserProfile,
  deleteAccount,
  deactivateAccount,
  reactivateAccount,
  getSessionHistory,
  revokeSession,
  getDevices,
  removeDevice,
  enable2FA,
  disable2FA,
  verify2FA,
  setupBiometric,
  removeBiometric,
  verifyBiometric,
  setupPasskey,
  verifyPasskey,
  removePasskey,
  setupHardwareToken,
  verifyHardwareToken,
  removeHardwareToken,
  getSecurityLogs,
  getLoginAttempts,
  getFailedAttempts,
  lockAccount,
  unlockAccount,
  getAccountStatus,
  getPrivacySettings,
  updatePrivacySettings,
  getNotificationSettings,
  updateNotificationSettings,
  getSecuritySettings,
  updateSecuritySettings,
  getPreferences,
  updatePreferences,
  getConnectedAccounts,
  connectAccount,
  disconnectAccount,
  getAuthorizedApps,
  revokeAppAccess,
  getAPITokens,
  createAPIToken,
  revokeAPIToken,
  getWebhookEndpoints,
  createWebhookEndpoint,
  updateWebhookEndpoint,
  deleteWebhookEndpoint,
  testWebhookEndpoint,
  getOAuthClients,
  createOAuthClient,
  updateOAuthClient,
  deleteOAuthClient,
  getOAuthTokens,
  revokeOAuthToken,
} from './authApi';

// Initial state with comprehensive structure
const initialState = {
  // User data
  user: null,
  profile: null,
  preferences: {},
  
  // Authentication state
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  
  // Tokens
  accessToken: null,
  refreshToken: null,
  idToken: null,
  sessionToken: null,
  csrfToken: null,
  
  // Token metadata
  tokenExpiry: null,
  tokenIssuedAt: null,
  tokenType: null,
  
  // Session data
  sessionId: null,
  sessionStart: null,
  sessionLastActivity: null,
  sessionTimeout: 3600000, // 1 hour in milliseconds
  
  // Security
  twoFactorEnabled: false,
  twoFactorMethod: null,
  twoFactorVerified: false,
  twoFactorSetupData: null,
  twoFactorBackupCodes: [],
  
  biometricEnabled: false,
  biometricType: null,
  biometricVerified: false,
  
  passkeyEnabled: false,
  passkeyId: null,
  passkeyVerified: false,
  
  hardwareTokenEnabled: false,
  hardwareTokenType: null,
  hardwareTokenId: null,
  hardwareTokenVerified: false,
  
  // Account status
  accountStatus: 'active', // active, suspended, locked, deactivated, deleted
  accountLocked: false,
  accountLockedUntil: null,
  accountLockReason: null,
  accountVerified: false,
  accountVerificationLevel: 'basic', // basic, enhanced, advanced
  
  // Login attempts
  loginAttempts: 0,
  failedLoginAttempts: 0,
  lastLoginAttempt: null,
  lastSuccessfulLogin: null,
  lastFailedLogin: null,
  lastLoginIp: null,
  lastLoginDevice: null,
  lastLoginLocation: null,
  lastLoginUserAgent: null,
  
  // Devices
  devices: [],
  currentDevice: null,
  trustedDevices: [],
  
  // Sessions
  sessions: [],
  maxSessions: 5,
  sessionHistory: [],
  
  // Permissions and roles
  permissions: [],
  roles: [],
  permissionsLoaded: false,
  
  // Connected accounts
  connectedAccounts: [],
  
  // Authorized apps
  authorizedApps: [],
  
  // API tokens
  apiTokens: [],
  
  // Webhooks
  webhooks: [],
  
  // OAuth
  oauthClients: [],
  oauthTokens: [],
  
  // Security logs
  securityLogs: [],
  loginHistory: [],
  
  // Settings
  settings: {
    privacy: {
      profileVisibility: 'public',
      emailVisibility: 'private',
      phoneVisibility: 'private',
      addressVisibility: 'private',
      orderHistoryVisibility: 'private',
      wishlistVisibility: 'public',
      activityVisibility: 'private',
    },
    notifications: {
      email: {
        marketing: true,
        orders: true,
        security: true,
        updates: true,
        newsletter: false,
      },
      sms: {
        orders: true,
        security: true,
        marketing: false,
      },
      push: {
        orders: true,
        security: true,
        marketing: false,
      },
      inApp: {
        orders: true,
        security: true,
        marketing: false,
        updates: true,
      },
    },
    security: {
      sessionTimeout: 3600000,
      maxSessions: 5,
      require2FA: false,
      requireBiometric: false,
      requirePasskey: false,
      requireHardwareToken: false,
      ipWhitelist: [],
      ipBlacklist: [],
      deviceWhitelist: [],
      deviceBlacklist: [],
      locationWhitelist: [],
      locationBlacklist: [],
      timeRestrictions: [],
      loginNotifications: true,
      suspiciousActivityAlerts: true,
    },
    preferences: {
      language: 'en',
      currency: 'USD',
      timezone: 'UTC',
      dateFormat: 'MM/DD/YYYY',
      timeFormat: '12h',
      theme: 'light',
      fontSize: 'medium',
      reducedMotion: false,
      highContrast: false,
    },
  },
  
  // MFA methods
  mfaMethods: [],
  preferredMfaMethod: null,
  
  // Recovery
  recoveryEmail: null,
  recoveryPhone: null,
  recoveryCodes: [],
  backupCodes: [],
  
  // Metadata
  createdAt: null,
  updatedAt: null,
  lastActivity: null,
  metadata: {},
  
  // Error state
  error: null,
  errorCode: null,
  errorDetails: null,
  
  // Loading states for different operations
  loadingStates: {
    login: false,
    register: false,
    logout: false,
    refresh: false,
    verify: false,
    update: false,
    delete: false,
    twoFactor: false,
    biometric: false,
    passkey: false,
    hardwareToken: false,
    permissions: false,
  },
};

// Async thunks for authentication operations

// Login with email
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password, rememberMe = false, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      // Track login attempt
      dispatch(setLoginAttempt({ email, timestamp: Date.now() }));
      
      // Validate input
      if (!email || !password) {
        throw new Error('Email and password are required');
      }
      
      // Rate limiting check
      const attempts = await getLoginAttempts(email);
      if (attempts >= 5) {
        const lastAttempt = await getLastLoginAttempt(email);
        const timeSinceLastAttempt = Date.now() - lastAttempt;
        if (timeSinceLastAttempt < 15 * 60 * 1000) { // 15 minutes
          throw new Error('Too many login attempts. Please try again later.');
        }
      }
      
      // Call API
      const response = await loginWithEmail({ email, password, rememberMe, deviceInfo });
      
      // Decode token
      const decodedToken = jwtDecode(response.accessToken);
      
      // Log successful login
      dispatch(addSecurityLog({
        type: 'login_success',
        timestamp: Date.now(),
        details: { email, method: 'email', deviceInfo },
      }));
      
      // Update login history
      dispatch(addLoginHistory({
        timestamp: Date.now(),
        success: true,
        method: 'email',
        ip: deviceInfo.ip,
        device: deviceInfo.device,
        location: deviceInfo.location,
      }));
      
      return {
        ...response,
        decodedToken,
        rememberMe,
      };
    } catch (error) {
      // Log failed login
      dispatch(addSecurityLog({
        type: 'login_failed',
        timestamp: Date.now(),
        details: { email, error: error.message },
      }));
      
      // Update login history
      dispatch(addLoginHistory({
        timestamp: Date.now(),
        success: false,
        method: 'email',
        error: error.message,
      }));
      
      // Increment failed attempts
      dispatch(incrementFailedAttempts({ email }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Login with phone
export const loginWithPhoneNumber = createAsyncThunk(
  'auth/loginWithPhone',
  async ({ phone, code, rememberMe = false, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      dispatch(setLoginAttempt({ phone, timestamp: Date.now() }));
      
      if (!phone || !code) {
        throw new Error('Phone and verification code are required');
      }
      
      const response = await loginWithPhone({ phone, code, rememberMe, deviceInfo });
      const decodedToken = jwtDecode(response.accessToken);
      
      dispatch(addSecurityLog({
        type: 'login_success',
        timestamp: Date.now(),
        details: { phone, method: 'phone', deviceInfo },
      }));
      
      return { ...response, decodedToken, rememberMe };
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'login_failed',
        timestamp: Date.now(),
        details: { phone, error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Login with username
export const loginWithUsername = createAsyncThunk(
  'auth/loginWithUsername',
  async ({ username, password, rememberMe = false, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      dispatch(setLoginAttempt({ username, timestamp: Date.now() }));
      
      if (!username || !password) {
        throw new Error('Username and password are required');
      }
      
      const response = await loginWithUsername({ username, password, rememberMe, deviceInfo });
      const decodedToken = jwtDecode(response.accessToken);
      
      dispatch(addSecurityLog({
        type: 'login_success',
        timestamp: Date.now(),
        details: { username, method: 'username', deviceInfo },
      }));
      
      return { ...response, decodedToken, rememberMe };
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'login_failed',
        timestamp: Date.now(),
        details: { username, error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Social login
export const socialLogin = createAsyncThunk(
  'auth/socialLogin',
  async ({ provider, token, rememberMe = false, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      dispatch(setLoginAttempt({ provider, timestamp: Date.now() }));
      
      if (!provider || !token) {
        throw new Error('Provider and token are required');
      }
      
      const response = await loginWithSocial({ provider, token, rememberMe, deviceInfo });
      const decodedToken = jwtDecode(response.accessToken);
      
      dispatch(addSecurityLog({
        type: 'login_success',
        timestamp: Date.now(),
        details: { provider, method: 'social', deviceInfo },
      }));
      
      return { ...response, decodedToken, rememberMe };
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'login_failed',
        timestamp: Date.now(),
        details: { provider, error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Register with email
export const register = createAsyncThunk(
  'auth/register',
  async ({ email, password, confirmPassword, profile = {}, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      if (!email || !password || !confirmPassword) {
        throw new Error('All fields are required');
      }
      
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      if (password.length < 8) {
        throw new Error('Password must be at least 8 characters');
      }
      
      if (!/[A-Z]/.test(password)) {
        throw new Error('Password must contain at least one uppercase letter');
      }
      
      if (!/[a-z]/.test(password)) {
        throw new Error('Password must contain at least one lowercase letter');
      }
      
      if (!/[0-9]/.test(password)) {
        throw new Error('Password must contain at least one number');
      }
      
      if (!/[!@#$%^&*]/.test(password)) {
        throw new Error('Password must contain at least one special character');
      }
      
      const response = await registerWithEmail({ email, password, profile, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'registration_success',
        timestamp: Date.now(),
        details: { email, method: 'email', deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'registration_failed',
        timestamp: Date.now(),
        details: { email, error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Register with phone
export const registerWithPhoneNumber = createAsyncThunk(
  'auth/registerWithPhone',
  async ({ phone, code, profile = {}, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      if (!phone || !code) {
        throw new Error('Phone and verification code are required');
      }
      
      const response = await registerWithPhone({ phone, code, profile, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'registration_success',
        timestamp: Date.now(),
        details: { phone, method: 'phone', deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'registration_failed',
        timestamp: Date.now(),
        details: { phone, error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Verify email
export const verifyEmailAddress = createAsyncThunk(
  'auth/verifyEmail',
  async ({ token, code }, { rejectWithValue, dispatch }) => {
    try {
      if (!token || !code) {
        throw new Error('Token and verification code are required');
      }
      
      const response = await verifyEmail({ token, code });
      
      dispatch(addSecurityLog({
        type: 'email_verified',
        timestamp: Date.now(),
        details: { success: true },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'email_verification_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Verify phone
export const verifyPhoneNumber = createAsyncThunk(
  'auth/verifyPhone',
  async ({ token, code }, { rejectWithValue, dispatch }) => {
    try {
      if (!token || !code) {
        throw new Error('Token and verification code are required');
      }
      
      const response = await verifyPhone({ token, code });
      
      dispatch(addSecurityLog({
        type: 'phone_verified',
        timestamp: Date.now(),
        details: { success: true },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'phone_verification_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Forgot password
export const forgotUserPassword = createAsyncThunk(
  'auth/forgotPassword',
  async ({ email, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      if (!email) {
        throw new Error('Email is required');
      }
      
      const response = await forgotPassword({ email, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'password_reset_requested',
        timestamp: Date.now(),
        details: { email, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'password_reset_failed',
        timestamp: Date.now(),
        details: { email, error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Reset password
export const resetUserPassword = createAsyncThunk(
  'auth/resetPassword',
  async ({ token, newPassword, confirmPassword, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      if (!token || !newPassword || !confirmPassword) {
        throw new Error('All fields are required');
      }
      
      if (newPassword !== confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      const response = await resetPassword({ token, newPassword, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'password_reset_completed',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'password_reset_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Change password
export const changeUserPassword = createAsyncThunk(
  'auth/changePassword',
  async ({ currentPassword, newPassword, confirmPassword, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!currentPassword || !newPassword || !confirmPassword) {
        throw new Error('All fields are required');
      }
      
      if (newPassword !== confirmPassword) {
        throw new Error('New passwords do not match');
      }
      
      const response = await changePassword({ 
        accessToken, 
        currentPassword, 
        newPassword,
        deviceInfo 
      });
      
      dispatch(addSecurityLog({
        type: 'password_changed',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'password_change_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Refresh token
export const refreshAccessToken = createAsyncThunk(
  'auth/refreshToken',
  async (_, { getState, rejectWithValue, dispatch }) => {
    try {
      const { refreshToken } = getState().auth;
      
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      
      const response = await refreshToken({ refreshToken });
      const decodedToken = jwtDecode(response.accessToken);
      
      dispatch(addSecurityLog({
        type: 'token_refreshed',
        timestamp: Date.now(),
      }));
      
      return { ...response, decodedToken };
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'token_refresh_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Logout
export const logout = createAsyncThunk(
  'auth/logout',
  async ({ everywhere = false, deviceInfo = {} } = {}, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken, refreshToken, sessionId } = getState().auth;
      
      if (accessToken) {
        await apiLogout({ 
          accessToken, 
          refreshToken, 
          sessionId, 
          everywhere,
          deviceInfo 
        });
      }
      
      dispatch(addSecurityLog({
        type: 'logout',
        timestamp: Date.now(),
        details: { everywhere, deviceInfo },
      }));
      
      // Clear all auth state
      dispatch(clearAuthState());
      
      return { success: true };
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'logout_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get user profile
export const fetchUserProfile = createAsyncThunk(
  'auth/fetchProfile',
  async (_, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await getUserProfile({ accessToken });
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update user profile
export const updateUserProfileData = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await updateUserProfile({ accessToken, profileData });
      
      dispatch(addSecurityLog({
        type: 'profile_updated',
        timestamp: Date.now(),
        details: { fields: Object.keys(profileData) },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'profile_update_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Enable 2FA
export const enableTwoFactorAuth = createAsyncThunk(
  'auth/enable2FA',
  async ({ method = 'authenticator', deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await enable2FA({ accessToken, method, deviceInfo });
      
      dispatch(addSecurityLog({
        type: '2fa_enabled',
        timestamp: Date.now(),
        details: { method, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: '2fa_enable_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Verify 2FA
export const verifyTwoFactorAuth = createAsyncThunk(
  'auth/verify2FA',
  async ({ code, method = 'authenticator', deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken, twoFactorSetupData } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await verify2FA({ 
        accessToken, 
        code, 
        method,
        secret: twoFactorSetupData?.secret,
        deviceInfo 
      });
      
      dispatch(addSecurityLog({
        type: '2fa_verified',
        timestamp: Date.now(),
        details: { method, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: '2fa_verification_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Disable 2FA
export const disableTwoFactorAuth = createAsyncThunk(
  'auth/disable2FA',
  async ({ code, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await disable2FA({ accessToken, code, deviceInfo });
      
      dispatch(addSecurityLog({
        type: '2fa_disabled',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: '2fa_disable_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Setup biometric
export const setupBiometricAuth = createAsyncThunk(
  'auth/setupBiometric',
  async ({ type = 'fingerprint', deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      // Check if device supports biometrics
      if (!window.PublicKeyCredential) {
        throw new Error('Biometric authentication not supported on this device');
      }
      
      const response = await setupBiometric({ accessToken, type, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'biometric_enabled',
        timestamp: Date.now(),
        details: { type, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'biometric_setup_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Verify biometric
export const verifyBiometricAuth = createAsyncThunk(
  'auth/verifyBiometric',
  async ({ credential, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await verifyBiometric({ accessToken, credential, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'biometric_verified',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'biometric_verification_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Remove biometric
export const removeBiometricAuth = createAsyncThunk(
  'auth/removeBiometric',
  async ({ deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await removeBiometric({ accessToken, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'biometric_disabled',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'biometric_removal_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Setup passkey
export const setupPasskeyAuth = createAsyncThunk(
  'auth/setupPasskey',
  async ({ deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      // Check if device supports passkeys
      if (!window.PublicKeyCredential) {
        throw new Error('Passkeys not supported on this device');
      }
      
      const response = await setupPasskey({ accessToken, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'passkey_enabled',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'passkey_setup_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Verify passkey
export const verifyPasskeyAuth = createAsyncThunk(
  'auth/verifyPasskey',
  async ({ credential, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await verifyPasskey({ accessToken, credential, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'passkey_verified',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'passkey_verification_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Remove passkey
export const removePasskeyAuth = createAsyncThunk(
  'auth/removePasskey',
  async ({ deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await removePasskey({ accessToken, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'passkey_disabled',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'passkey_removal_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get permissions
export const fetchUserPermissions = createAsyncThunk(
  'auth/fetchPermissions',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await getPermissions({ accessToken });
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get roles
export const fetchUserRoles = createAsyncThunk(
  'auth/fetchRoles',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await getRoles({ accessToken });
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get sessions
export const fetchUserSessions = createAsyncThunk(
  'auth/fetchSessions',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await getSessionHistory({ accessToken });
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Revoke session
export const revokeUserSession = createAsyncThunk(
  'auth/revokeSession',
  async ({ sessionId, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await revokeSession({ accessToken, sessionId, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'session_revoked',
        timestamp: Date.now(),
        details: { sessionId, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'session_revoke_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get devices
export const fetchUserDevices = createAsyncThunk(
  'auth/fetchDevices',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await getDevices({ accessToken });
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Remove device
export const removeUserDevice = createAsyncThunk(
  'auth/removeDevice',
  async ({ deviceId, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await removeDevice({ accessToken, deviceId, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'device_removed',
        timestamp: Date.now(),
        details: { deviceId, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'device_removal_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get security logs
export const fetchSecurityLogs = createAsyncThunk(
  'auth/fetchSecurityLogs',
  async ({ limit = 100, offset = 0 } = {}, { getState, rejectWithValue }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await getSecurityLogs({ accessToken, limit, offset });
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update privacy settings
export const updatePrivacySettings = createAsyncThunk(
  'auth/updatePrivacySettings',
  async (settings, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await updatePrivacySettings({ accessToken, settings });
      
      dispatch(addSecurityLog({
        type: 'privacy_settings_updated',
        timestamp: Date.now(),
        details: { settings },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'privacy_settings_update_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update notification settings
export const updateNotificationSettings = createAsyncThunk(
  'auth/updateNotificationSettings',
  async (settings, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await updateNotificationSettings({ accessToken, settings });
      
      dispatch(addSecurityLog({
        type: 'notification_settings_updated',
        timestamp: Date.now(),
        details: { settings },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'notification_settings_update_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update security settings
export const updateSecuritySettings = createAsyncThunk(
  'auth/updateSecuritySettings',
  async (settings, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await updateSecuritySettings({ accessToken, settings });
      
      dispatch(addSecurityLog({
        type: 'security_settings_updated',
        timestamp: Date.now(),
        details: { settings },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'security_settings_update_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update preferences
export const updateUserPreferences = createAsyncThunk(
  'auth/updatePreferences',
  async (preferences, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await updatePreferences({ accessToken, preferences });
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Delete account
export const deleteUserAccount = createAsyncThunk(
  'auth/deleteAccount',
  async ({ password, confirmation, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      if (confirmation !== 'DELETE') {
        throw new Error('Please type DELETE to confirm');
      }
      
      const response = await deleteAccount({ accessToken, password, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'account_deleted',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      // Clear all auth state
      dispatch(clearAuthState());
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'account_deletion_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Deactivate account
export const deactivateUserAccount = createAsyncThunk(
  'auth/deactivateAccount',
  async ({ password, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await deactivateAccount({ accessToken, password, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'account_deactivated',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      // Clear all auth state
      dispatch(clearAuthState());
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'account_deactivation_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Reactivate account
export const reactivateUserAccount = createAsyncThunk(
  'auth/reactivateAccount',
  async ({ email, password, deviceInfo = {} }, { rejectWithValue, dispatch }) => {
    try {
      const response = await reactivateAccount({ email, password, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'account_reactivated',
        timestamp: Date.now(),
        details: { deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'account_reactivation_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Create API token
export const createUserApiToken = createAsyncThunk(
  'auth/createApiToken',
  async ({ name, expiresIn, permissions = [] }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await createAPIToken({ accessToken, name, expiresIn, permissions });
      
      dispatch(addSecurityLog({
        type: 'api_token_created',
        timestamp: Date.now(),
        details: { name, expiresIn },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'api_token_creation_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Revoke API token
export const revokeUserApiToken = createAsyncThunk(
  'auth/revokeApiToken',
  async ({ tokenId, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await revokeAPIToken({ accessToken, tokenId, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'api_token_revoked',
        timestamp: Date.now(),
        details: { tokenId, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'api_token_revocation_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Create webhook
export const createWebhook = createAsyncThunk(
  'auth/createWebhook',
  async ({ url, events, secret, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await createWebhookEndpoint({ 
        accessToken, 
        url, 
        events, 
        secret,
        deviceInfo 
      });
      
      dispatch(addSecurityLog({
        type: 'webhook_created',
        timestamp: Date.now(),
        details: { url, events },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'webhook_creation_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update webhook
export const updateWebhook = createAsyncThunk(
  'auth/updateWebhook',
  async ({ webhookId, url, events, secret, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await updateWebhookEndpoint({ 
        accessToken, 
        webhookId, 
        url, 
        events, 
        secret,
        deviceInfo 
      });
      
      dispatch(addSecurityLog({
        type: 'webhook_updated',
        timestamp: Date.now(),
        details: { webhookId, url, events },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'webhook_update_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Delete webhook
export const deleteWebhook = createAsyncThunk(
  'auth/deleteWebhook',
  async ({ webhookId, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await deleteWebhookEndpoint({ accessToken, webhookId, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'webhook_deleted',
        timestamp: Date.now(),
        details: { webhookId, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'webhook_deletion_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Test webhook
export const testWebhook = createAsyncThunk(
  'auth/testWebhook',
  async ({ webhookId, event, data = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await testWebhookEndpoint({ accessToken, webhookId, event, data });
      
      dispatch(addSecurityLog({
        type: 'webhook_tested',
        timestamp: Date.now(),
        details: { webhookId, event },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'webhook_test_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Create OAuth client
export const createOAuthClient = createAsyncThunk(
  'auth/createOAuthClient',
  async ({ name, redirectUris, scopes, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await createOAuthClient({ 
        accessToken, 
        name, 
        redirectUris, 
        scopes,
        deviceInfo 
      });
      
      dispatch(addSecurityLog({
        type: 'oauth_client_created',
        timestamp: Date.now(),
        details: { name, redirectUris, scopes },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'oauth_client_creation_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update OAuth client
export const updateOAuthClientData = createAsyncThunk(
  'auth/updateOAuthClient',
  async ({ clientId, name, redirectUris, scopes, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await updateOAuthClient({ 
        accessToken, 
        clientId, 
        name, 
        redirectUris, 
        scopes,
        deviceInfo 
      });
      
      dispatch(addSecurityLog({
        type: 'oauth_client_updated',
        timestamp: Date.now(),
        details: { clientId, name },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'oauth_client_update_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Delete OAuth client
export const deleteOAuthClient = createAsyncThunk(
  'auth/deleteOAuthClient',
  async ({ clientId, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await deleteOAuthClient({ accessToken, clientId, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'oauth_client_deleted',
        timestamp: Date.now(),
        details: { clientId, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'oauth_client_deletion_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Revoke OAuth token
export const revokeOAuthToken = createAsyncThunk(
  'auth/revokeOAuthToken',
  async ({ tokenId, deviceInfo = {} }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { accessToken } = getState().auth;
      
      if (!accessToken) {
        throw new Error('No access token available');
      }
      
      const response = await revokeOAuthToken({ accessToken, tokenId, deviceInfo });
      
      dispatch(addSecurityLog({
        type: 'oauth_token_revoked',
        timestamp: Date.now(),
        details: { tokenId, deviceInfo },
      }));
      
      return response;
    } catch (error) {
      dispatch(addSecurityLog({
        type: 'oauth_token_revocation_failed',
        timestamp: Date.now(),
        details: { error: error.message },
      }));
      
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Set login attempt
    setLoginAttempt: (state, action) => {
      state.lastLoginAttempt = action.payload.timestamp;
    },
    
    // Increment failed attempts
    incrementFailedAttempts: (state, action) => {
      state.failedLoginAttempts += 1;
      state.lastFailedLogin = Date.now();
      
      // Lock account after 5 failed attempts
      if (state.failedLoginAttempts >= 5) {
        state.accountLocked = true;
        state.accountLockedUntil = Date.now() + 15 * 60 * 1000; // 15 minutes
        state.accountLockReason = 'Too many failed login attempts';
      }
    },
    
    // Add security log
    addSecurityLog: (state, action) => {
      state.securityLogs.unshift(action.payload);
      // Keep only last 1000 logs
      if (state.securityLogs.length > 1000) {
        state.securityLogs = state.securityLogs.slice(0, 1000);
      }
    },
    
    // Add login history
    addLoginHistory: (state, action) => {
      state.loginHistory.unshift(action.payload);
      // Keep only last 100 entries
      if (state.loginHistory.length > 100) {
        state.loginHistory = state.loginHistory.slice(0, 100);
      }
    },
    
    // Clear auth state
    clearAuthState: (state) => {
      return { ...initialState };
    },
    
    // Update session activity
    updateSessionActivity: (state) => {
      state.sessionLastActivity = Date.now();
    },
    
    // Set current device
    setCurrentDevice: (state, action) => {
      state.currentDevice = action.payload;
    },
    
    // Add trusted device
    addTrustedDevice: (state, action) => {
      if (!state.trustedDevices.some(d => d.id === action.payload.id)) {
        state.trustedDevices.push(action.payload);
      }
    },
    
    // Remove trusted device
    removeTrustedDevice: (state, action) => {
      state.trustedDevices = state.trustedDevices.filter(d => d.id !== action.payload);
    },
    
    // Set MFA methods
    setMfaMethods: (state, action) => {
      state.mfaMethods = action.payload;
    },
    
    // Set preferred MFA method
    setPreferredMfaMethod: (state, action) => {
      state.preferredMfaMethod = action.payload;
    },
    
    // Set recovery codes
    setRecoveryCodes: (state, action) => {
      state.recoveryCodes = action.payload;
    },
    
    // Set backup codes
    setBackupCodes: (state, action) => {
      state.backupCodes = action.payload;
    },
    
    // Update account status
    updateAccountStatus: (state, action) => {
      state.accountStatus = action.payload.status;
      state.accountLocked = action.payload.locked || false;
      state.accountLockedUntil = action.payload.lockedUntil || null;
      state.accountLockReason = action.payload.reason || null;
    },
    
    // Update verification level
    updateVerificationLevel: (state, action) => {
      state.accountVerificationLevel = action.payload;
    },
    
    // Set error
    setAuthError: (state, action) => {
      state.error = action.payload.message;
      state.errorCode = action.payload.code;
      state.errorDetails = action.payload.details;
    },
    
    // Clear error
    clearAuthError: (state) => {
      state.error = null;
      state.errorCode = null;
      state.errorDetails = null;
    },
    
    // Set loading state
    setLoadingState: (state, action) => {
      const { operation, isLoading } = action.payload;
      state.loadingStates[operation] = isLoading;
    },
    
    // Update user data
    updateUserData: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      state.updatedAt = Date.now();
    },
    
    // Update profile data
    updateProfileData: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
      state.updatedAt = Date.now();
    },
    
    // Update preferences
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    
    // Update settings
    updateSettings: (state, action) => {
      const { category, settings } = action.payload;
      state.settings[category] = { ...state.settings[category], ...settings };
    },
    
    // Reset auth state
    resetAuthState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loadingStates.login = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loadingStates.login = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.idToken = action.payload.idToken;
        state.tokenExpiry = action.payload.decodedToken.exp * 1000;
        state.tokenIssuedAt = action.payload.decodedToken.iat * 1000;
        state.sessionId = action.payload.sessionId || uuidv4();
        state.sessionStart = Date.now();
        state.sessionLastActivity = Date.now();
        state.lastSuccessfulLogin = Date.now();
        state.lastLoginIp = action.payload.deviceInfo?.ip;
        state.lastLoginDevice = action.payload.deviceInfo?.device;
        state.lastLoginLocation = action.payload.deviceInfo?.location;
        state.lastLoginUserAgent = action.payload.deviceInfo?.userAgent;
        state.failedLoginAttempts = 0;
        state.isInitialized = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.loadingStates.login = false;
        state.error = action.payload;
        state.isInitialized = true;
      })
      
      // Login with phone
      .addCase(loginWithPhoneNumber.pending, (state) => {
        state.loadingStates.login = true;
        state.error = null;
      })
      .addCase(loginWithPhoneNumber.fulfilled, (state, action) => {
        state.loadingStates.login = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.tokenExpiry = action.payload.decodedToken.exp * 1000;
        state.sessionId = action.payload.sessionId || uuidv4();
        state.sessionStart = Date.now();
        state.sessionLastActivity = Date.now();
        state.lastSuccessfulLogin = Date.now();
        state.failedLoginAttempts = 0;
        state.isInitialized = true;
      })
      .addCase(loginWithPhoneNumber.rejected, (state, action) => {
        state.loadingStates.login = false;
        state.error = action.payload;
        state.isInitialized = true;
      })
      
      // Login with username
      .addCase(loginWithUsername.pending, (state) => {
        state.loadingStates.login = true;
        state.error = null;
      })
      .addCase(loginWithUsername.fulfilled, (state, action) => {
        state.loadingStates.login = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.tokenExpiry = action.payload.decodedToken.exp * 1000;
        state.sessionId = action.payload.sessionId || uuidv4();
        state.sessionStart = Date.now();
        state.sessionLastActivity = Date.now();
        state.lastSuccessfulLogin = Date.now();
        state.failedLoginAttempts = 0;
        state.isInitialized = true;
      })
      .addCase(loginWithUsername.rejected, (state, action) => {
        state.loadingStates.login = false;
        state.error = action.payload;
        state.isInitialized = true;
      })
      
      // Social login
      .addCase(socialLogin.pending, (state) => {
        state.loadingStates.login = true;
        state.error = null;
      })
      .addCase(socialLogin.fulfilled, (state, action) => {
        state.loadingStates.login = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.tokenExpiry = action.payload.decodedToken.exp * 1000;
        state.sessionId = action.payload.sessionId || uuidv4();
        state.sessionStart = Date.now();
        state.sessionLastActivity = Date.now();
        state.lastSuccessfulLogin = Date.now();
        state.failedLoginAttempts = 0;
        state.isInitialized = true;
      })
      .addCase(socialLogin.rejected, (state, action) => {
        state.loadingStates.login = false;
        state.error = action.payload;
        state.isInitialized = true;
      })
      
      // Register
      .addCase(register.pending, (state) => {
        state.loadingStates.register = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loadingStates.register = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.tokenExpiry = action.payload.tokenExpiry;
        state.sessionId = action.payload.sessionId || uuidv4();
        state.sessionStart = Date.now();
        state.sessionLastActivity = Date.now();
        state.lastSuccessfulLogin = Date.now();
        state.accountVerified = false;
        state.accountVerificationLevel = 'basic';
        state.createdAt = Date.now();
        state.updatedAt = Date.now();
        state.isInitialized = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.loadingStates.register = false;
        state.error = action.payload;
        state.isInitialized = true;
      })
      
      // Register with phone
      .addCase(registerWithPhoneNumber.pending, (state) => {
        state.loadingStates.register = true;
        state.error = null;
      })
      .addCase(registerWithPhoneNumber.fulfilled, (state, action) => {
        state.loadingStates.register = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.tokenExpiry = action.payload.tokenExpiry;
        state.sessionId = action.payload.sessionId || uuidv4();
        state.sessionStart = Date.now();
        state.sessionLastActivity = Date.now();
        state.lastSuccessfulLogin = Date.now();
        state.accountVerified = true;
        state.accountVerificationLevel = 'enhanced';
        state.createdAt = Date.now();
        state.updatedAt = Date.now();
        state.isInitialized = true;
      })
      .addCase(registerWithPhoneNumber.rejected, (state, action) => {
        state.loadingStates.register = false;
        state.error = action.payload;
        state.isInitialized = true;
      })
      
      // Verify email
      .addCase(verifyEmailAddress.pending, (state) => {
        state.loadingStates.verify = true;
        state.error = null;
      })
      .addCase(verifyEmailAddress.fulfilled, (state) => {
        state.loadingStates.verify = false;
        state.accountVerified = true;
        if (state.accountVerificationLevel === 'basic') {
          state.accountVerificationLevel = 'enhanced';
        }
      })
      .addCase(verifyEmailAddress.rejected, (state, action) => {
        state.loadingStates.verify = false;
        state.error = action.payload;
      })
      
      // Verify phone
      .addCase(verifyPhoneNumber.pending, (state) => {
        state.loadingStates.verify = true;
        state.error = null;
      })
      .addCase(verifyPhoneNumber.fulfilled, (state) => {
        state.loadingStates.verify = false;
        state.accountVerified = true;
        if (state.accountVerificationLevel === 'enhanced') {
          state.accountVerificationLevel = 'advanced';
        }
      })
      .addCase(verifyPhoneNumber.rejected, (state, action) => {
        state.loadingStates.verify = false;
        state.error = action.payload;
      })
      
      // Forgot password
      .addCase(forgotUserPassword.pending, (state) => {
        state.loadingStates.loading = true;
        state.error = null;
      })
      .addCase(forgotUserPassword.fulfilled, (state) => {
        state.loadingStates.loading = false;
      })
      .addCase(forgotUserPassword.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Reset password
      .addCase(resetUserPassword.pending, (state) => {
        state.loadingStates.loading = true;
        state.error = null;
      })
      .addCase(resetUserPassword.fulfilled, (state) => {
        state.loadingStates.loading = false;
      })
      .addCase(resetUserPassword.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Change password
      .addCase(changeUserPassword.pending, (state) => {
        state.loadingStates.update = true;
        state.error = null;
      })
      .addCase(changeUserPassword.fulfilled, (state) => {
        state.loadingStates.update = false;
      })
      .addCase(changeUserPassword.rejected, (state, action) => {
        state.loadingStates.update = false;
        state.error = action.payload;
      })
      
      // Refresh token
      .addCase(refreshAccessToken.pending, (state) => {
        state.loadingStates.refresh = true;
      })
      .addCase(refreshAccessToken.fulfilled, (state, action) => {
        state.loadingStates.refresh = false;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken || state.refreshToken;
        state.tokenExpiry = action.payload.decodedToken.exp * 1000;
        state.tokenIssuedAt = action.payload.decodedToken.iat * 1000;
        state.sessionLastActivity = Date.now();
      })
      .addCase(refreshAccessToken.rejected, (state, action) => {
        state.loadingStates.refresh = false;
        state.isAuthenticated = false;
        state.accessToken = null;
        state.refreshToken = null;
        state.error = action.payload;
      })
      
      // Logout
      .addCase(logout.pending, (state) => {
        state.loadingStates.logout = true;
      })
      .addCase(logout.fulfilled, () => {
        return initialState;
      })
      .addCase(logout.rejected, () => {
        return initialState;
      })
      
      // Fetch profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loadingStates.loading = true;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loadingStates.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Update profile
      .addCase(updateUserProfileData.pending, (state) => {
        state.loadingStates.update = true;
      })
      .addCase(updateUserProfileData.fulfilled, (state, action) => {
        state.loadingStates.update = false;
        state.profile = { ...state.profile, ...action.payload };
        state.updatedAt = Date.now();
      })
      .addCase(updateUserProfileData.rejected, (state, action) => {
        state.loadingStates.update = false;
        state.error = action.payload;
      })
      
      // Enable 2FA
      .addCase(enableTwoFactorAuth.pending, (state) => {
        state.loadingStates.twoFactor = true;
      })
      .addCase(enableTwoFactorAuth.fulfilled, (state, action) => {
        state.loadingStates.twoFactor = false;
        state.twoFactorSetupData = action.payload.setupData;
        state.twoFactorBackupCodes = action.payload.backupCodes;
      })
      .addCase(enableTwoFactorAuth.rejected, (state, action) => {
        state.loadingStates.twoFactor = false;
        state.error = action.payload;
      })
      
      // Verify 2FA
      .addCase(verifyTwoFactorAuth.pending, (state) => {
        state.loadingStates.twoFactor = true;
      })
      .addCase(verifyTwoFactorAuth.fulfilled, (state, action) => {
        state.loadingStates.twoFactor = false;
        state.twoFactorEnabled = true;
        state.twoFactorMethod = action.payload.method;
        state.twoFactorVerified = true;
        state.twoFactorSetupData = null;
        state.mfaMethods.push({
          type: action.payload.method,
          enabled: true,
          verified: true,
        });
      })
      .addCase(verifyTwoFactorAuth.rejected, (state, action) => {
        state.loadingStates.twoFactor = false;
        state.error = action.payload;
      })
      
      // Disable 2FA
      .addCase(disableTwoFactorAuth.pending, (state) => {
        state.loadingStates.twoFactor = true;
      })
      .addCase(disableTwoFactorAuth.fulfilled, (state) => {
        state.loadingStates.twoFactor = false;
        state.twoFactorEnabled = false;
        state.twoFactorMethod = null;
        state.twoFactorVerified = false;
        state.twoFactorSetupData = null;
        state.twoFactorBackupCodes = [];
        state.mfaMethods = state.mfaMethods.filter(m => 
          !['authenticator', 'sms', 'email'].includes(m.type)
        );
      })
      .addCase(disableTwoFactorAuth.rejected, (state, action) => {
        state.loadingStates.twoFactor = false;
        state.error = action.payload;
      })
      
      // Setup biometric
      .addCase(setupBiometricAuth.pending, (state) => {
        state.loadingStates.biometric = true;
      })
      .addCase(setupBiometricAuth.fulfilled, (state, action) => {
        state.loadingStates.biometric = false;
        state.biometricEnabled = true;
        state.biometricType = action.payload.type;
        state.biometricId = action.payload.id;
        state.mfaMethods.push({
          type: 'biometric',
          enabled: true,
          verified: false,
        });
      })
      .addCase(setupBiometricAuth.rejected, (state, action) => {
        state.loadingStates.biometric = false;
        state.error = action.payload;
      })
      
      // Verify biometric
      .addCase(verifyBiometricAuth.pending, (state) => {
        state.loadingStates.biometric = true;
      })
      .addCase(verifyBiometricAuth.fulfilled, (state) => {
        state.loadingStates.biometric = false;
        state.biometricVerified = true;
        state.mfaMethods = state.mfaMethods.map(m => 
          m.type === 'biometric' ? { ...m, verified: true } : m
        );
      })
      .addCase(verifyBiometricAuth.rejected, (state, action) => {
        state.loadingStates.biometric = false;
        state.error = action.payload;
      })
      
      // Remove biometric
      .addCase(removeBiometricAuth.pending, (state) => {
        state.loadingStates.biometric = true;
      })
      .addCase(removeBiometricAuth.fulfilled, (state) => {
        state.loadingStates.biometric = false;
        state.biometricEnabled = false;
        state.biometricType = null;
        state.biometricId = null;
        state.biometricVerified = false;
        state.mfaMethods = state.mfaMethods.filter(m => m.type !== 'biometric');
      })
      .addCase(removeBiometricAuth.rejected, (state, action) => {
        state.loadingStates.biometric = false;
        state.error = action.payload;
      })
      
      // Setup passkey
      .addCase(setupPasskeyAuth.pending, (state) => {
        state.loadingStates.passkey = true;
      })
      .addCase(setupPasskeyAuth.fulfilled, (state, action) => {
        state.loadingStates.passkey = false;
        state.passkeyEnabled = true;
        state.passkeyId = action.payload.id;
        state.mfaMethods.push({
          type: 'passkey',
          enabled: true,
          verified: false,
        });
      })
      .addCase(setupPasskeyAuth.rejected, (state, action) => {
        state.loadingStates.passkey = false;
        state.error = action.payload;
      })
      
      // Verify passkey
      .addCase(verifyPasskeyAuth.pending, (state) => {
        state.loadingStates.passkey = true;
      })
      .addCase(verifyPasskeyAuth.fulfilled, (state) => {
        state.loadingStates.passkey = false;
        state.passkeyVerified = true;
        state.mfaMethods = state.mfaMethods.map(m => 
          m.type === 'passkey' ? { ...m, verified: true } : m
        );
      })
      .addCase(verifyPasskeyAuth.rejected, (state, action) => {
        state.loadingStates.passkey = false;
        state.error = action.payload;
      })
      
      // Remove passkey
      .addCase(removePasskeyAuth.pending, (state) => {
        state.loadingStates.passkey = true;
      })
      .addCase(removePasskeyAuth.fulfilled, (state) => {
        state.loadingStates.passkey = false;
        state.passkeyEnabled = false;
        state.passkeyId = null;
        state.passkeyVerified = false;
        state.mfaMethods = state.mfaMethods.filter(m => m.type !== 'passkey');
      })
      .addCase(removePasskeyAuth.rejected, (state, action) => {
        state.loadingStates.passkey = false;
        state.error = action.payload;
      })
      
      // Fetch permissions
      .addCase(fetchUserPermissions.pending, (state) => {
        state.loadingStates.permissions = true;
      })
      .addCase(fetchUserPermissions.fulfilled, (state, action) => {
        state.loadingStates.permissions = false;
        state.permissions = action.payload;
        state.permissionsLoaded = true;
      })
      .addCase(fetchUserPermissions.rejected, (state, action) => {
        state.loadingStates.permissions = false;
        state.error = action.payload;
      })
      
      // Fetch roles
      .addCase(fetchUserRoles.pending, (state) => {
        state.loadingStates.loading = true;
      })
      .addCase(fetchUserRoles.fulfilled, (state, action) => {
        state.loadingStates.loading = false;
        state.roles = action.payload;
      })
      .addCase(fetchUserRoles.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Fetch sessions
      .addCase(fetchUserSessions.pending, (state) => {
        state.loadingStates.loading = true;
      })
      .addCase(fetchUserSessions.fulfilled, (state, action) => {
        state.loadingStates.loading = false;
        state.sessions = action.payload;
      })
      .addCase(fetchUserSessions.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Revoke session
      .addCase(revokeUserSession.pending, (state) => {
        state.loadingStates.loading = true;
      })
      .addCase(revokeUserSession.fulfilled, (state, action) => {
        state.loadingStates.loading = false;
        state.sessions = state.sessions.filter(s => s.id !== action.payload.sessionId);
      })
      .addCase(revokeUserSession.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Fetch devices
      .addCase(fetchUserDevices.pending, (state) => {
        state.loadingStates.loading = true;
      })
      .addCase(fetchUserDevices.fulfilled, (state, action) => {
        state.loadingStates.loading = false;
        state.devices = action.payload;
      })
      .addCase(fetchUserDevices.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Remove device
      .addCase(removeUserDevice.pending, (state) => {
        state.loadingStates.loading = true;
      })
      .addCase(removeUserDevice.fulfilled, (state, action) => {
        state.loadingStates.loading = false;
        state.devices = state.devices.filter(d => d.id !== action.payload.deviceId);
      })
      .addCase(removeUserDevice.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Fetch security logs
      .addCase(fetchSecurityLogs.pending, (state) => {
        state.loadingStates.loading = true;
      })
      .addCase(fetchSecurityLogs.fulfilled, (state, action) => {
        state.loadingStates.loading = false;
        state.securityLogs = action.payload;
      })
      .addCase(fetchSecurityLogs.rejected, (state, action) => {
        state.loadingStates.loading = false;
        state.error = action.payload;
      })
      
      // Update privacy settings
      .addCase(updatePrivacySettings.fulfilled, (state, action) => {
        state.settings.privacy = { ...state.settings.privacy, ...action.payload };
      })
      
      // Update notification settings
      .addCase(updateNotificationSettings.fulfilled, (state, action) => {
        state.settings.notifications = { ...state.settings.notifications, ...action.payload };
      })
      
      // Update security settings
      .addCase(updateSecuritySettings.fulfilled, (state, action) => {
        state.settings.security = { ...state.settings.security, ...action.payload };
      })
      
      // Update preferences
      .addCase(updateUserPreferences.fulfilled, (state, action) => {
        state.preferences = { ...state.preferences, ...action.payload };
      })
      
      // Delete account
      .addCase(deleteUserAccount.pending, (state) => {
        state.loadingStates.delete = true;
      })
      .addCase(deleteUserAccount.fulfilled, () => {
        return initialState;
      })
      .addCase(deleteUserAccount.rejected, (state, action) => {
        state.loadingStates.delete = false;
        state.error = action.payload;
      })
      
      // Deactivate account
      .addCase(deactivateUserAccount.pending, (state) => {
        state.loadingStates.update = true;
      })
      .addCase(deactivateUserAccount.fulfilled, () => {
        return initialState;
      })
      .addCase(deactivateUserAccount.rejected, (state, action) => {
        state.loadingStates.update = false;
        state.error = action.payload;
      })
      
      // Reactivate account
      .addCase(reactivateUserAccount.pending, (state) => {
        state.loadingStates.login = true;
      })
      .addCase(reactivateUserAccount.fulfilled, (state, action) => {
        state.loadingStates.login = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.tokenExpiry = action.payload.tokenExpiry;
        state.sessionId = action.payload.sessionId || uuidv4();
        state.sessionStart = Date.now();
        state.sessionLastActivity = Date.now();
        state.accountStatus = 'active';
        state.accountLocked = false;
        state.accountLockedUntil = null;
        state.accountLockReason = null;
      })
      .addCase(reactivateUserAccount.rejected, (state, action) => {
        state.loadingStates.login = false;
        state.error = action.payload;
      })
      
      // Create API token
      .addCase(createUserApiToken.fulfilled, (state, action) => {
        state.apiTokens.push(action.payload);
      })
      
      // Revoke API token
      .addCase(revokeUserApiToken.fulfilled, (state, action) => {
        state.apiTokens = state.apiTokens.filter(t => t.id !== action.payload.tokenId);
      })
      
      // Create webhook
      .addCase(createWebhook.fulfilled, (state, action) => {
        state.webhooks.push(action.payload);
      })
      
      // Update webhook
      .addCase(updateWebhook.fulfilled, (state, action) => {
        const index = state.webhooks.findIndex(w => w.id === action.payload.id);
        if (index !== -1) {
          state.webhooks[index] = action.payload;
        }
      })
      
      // Delete webhook
      .addCase(deleteWebhook.fulfilled, (state, action) => {
        state.webhooks = state.webhooks.filter(w => w.id !== action.payload.webhookId);
      })
      
      // Create OAuth client
      .addCase(createOAuthClient.fulfilled, (state, action) => {
        state.oauthClients.push(action.payload);
      })
      
      // Update OAuth client
      .addCase(updateOAuthClientData.fulfilled, (state, action) => {
        const index = state.oauthClients.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.oauthClients[index] = action.payload;
        }
      })
      
      // Delete OAuth client
      .addCase(deleteOAuthClient.fulfilled, (state, action) => {
        state.oauthClients = state.oauthClients.filter(c => c.id !== action.payload.clientId);
      })
      
      // Revoke OAuth token
      .addCase(revokeOAuthToken.fulfilled, (state, action) => {
        state.oauthTokens = state.oauthTokens.filter(t => t.id !== action.payload.tokenId);
      });
  },
});

// Export actions
export const {
  setLoginAttempt,
  incrementFailedAttempts,
  addSecurityLog,
  addLoginHistory,
  clearAuthState,
  updateSessionActivity,
  setCurrentDevice,
  addTrustedDevice,
  removeTrustedDevice,
  setMfaMethods,
  setPreferredMfaMethod,
  setRecoveryCodes,
  setBackupCodes,
  updateAccountStatus,
  updateVerificationLevel,
  setAuthError,
  clearAuthError,
  setLoadingState,
  updateUserData,
  updateProfileData,
  updatePreferences,
  updateSettings,
  resetAuthState,
} = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectProfile = (state) => state.auth.profile;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectIsLoading = (state) => state.auth.isLoading;
export const selectAccessToken = (state) => state.auth.accessToken;
export const selectRefreshToken = (state) => state.auth.refreshToken;
export const selectTokenExpiry = (state) => state.auth.tokenExpiry;
export const selectSessionId = (state) => state.auth.sessionId;
export const selectPermissions = (state) => state.auth.permissions;
export const selectRoles = (state) => state.auth.roles;
export const selectTwoFactorEnabled = (state) => state.auth.twoFactorEnabled;
export const selectBiometricEnabled = (state) => state.auth.biometricEnabled;
export const selectPasskeyEnabled = (state) => state.auth.passkeyEnabled;
export const selectAccountStatus = (state) => state.auth.accountStatus;
export const selectAccountLocked = (state) => state.auth.accountLocked;
export const selectError = (state) => state.auth.error;
export const selectSettings = (state) => state.auth.settings;
export const selectPreferences = (state) => state.auth.preferences;

// Memoized selectors
export const selectUserFullName = createSelector(
  [selectUser],
  (user) => user ? `${user.firstName} ${user.lastName}`.trim() : null
);

export const selectUserInitials = createSelector(
  [selectUser],
  (user) => {
    if (!user) return null;
    const first = user.firstName?.[0] || '';
    const last = user.lastName?.[0] || '';
    return (first + last).toUpperCase();
  }
);

export const selectIsTokenExpired = createSelector(
  [selectTokenExpiry],
  (expiry) => expiry ? Date.now() > expiry : true
);

export const selectHasPermission = createSelector(
  [selectPermissions, (_, permission) => permission],
  (permissions, permission) => permissions?.includes(permission) || false
);

export const selectHasRole = createSelector(
  [selectRoles, (_, role) => role],
  (roles, role) => roles?.includes(role) || false
);

export const selectIsAdmin = createSelector(
  [selectRoles],
  (roles) => roles?.includes('admin') || false
);

export const selectMfaRequired = createSelector(
  [selectTwoFactorEnabled, selectBiometricEnabled, selectPasskeyEnabled],
  (twoFactor, biometric, passkey) => twoFactor || biometric || passkey
);

export const selectMfaVerified = createSelector(
  [selectTwoFactorVerified, selectBiometricVerified, selectPasskeyVerified],
  (twoFactor, biometric, passkey) => twoFactor || biometric || passkey
);

export const selectAccountLockedStatus = createSelector(
  [selectAccountLocked, (state) => state.auth.accountLockedUntil],
  (locked, until) => locked && until && Date.now() < until
);

export const selectSessionTimeout = createSelector(
  [selectSessionLastActivity, (state) => state.auth.sessionTimeout],
  (lastActivity, timeout) => {
    if (!lastActivity) return false;
    return Date.now() - lastActivity > timeout;
  }
);

// Middleware for token refresh
export const tokenRefreshMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Check if token is about to expire (5 minutes before)
  const state = store.getState().auth;
  if (state.isAuthenticated && state.tokenExpiry) {
    const timeUntilExpiry = state.tokenExpiry - Date.now();
    if (timeUntilExpiry < 5 * 60 * 1000 && timeUntilExpiry > 0) {
      store.dispatch(refreshAccessToken());
    }
  }
  
  return result;
};

// Middleware for session activity
export const sessionActivityMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Update session activity on any action
  const state = store.getState().auth;
  if (state.isAuthenticated) {
    store.dispatch(updateSessionActivity());
  }
  
  return result;
};

// Middleware for security logging
export const securityLoggingMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Log security-relevant actions
  const securityActions = [
    'auth/login',
    'auth/logout',
    'auth/changePassword',
    'auth/enable2FA',
    'auth/disable2FA',
    'auth/setupBiometric',
    'auth/removeBiometric',
    'auth/setupPasskey',
    'auth/removePasskey',
    'auth/deleteAccount',
    'auth/deactivateAccount',
  ];
  
  if (securityActions.includes(action.type)) {
    const state = store.getState().auth;
    store.dispatch(addSecurityLog({
      type: 'action',
      action: action.type,
      timestamp: Date.now(),
      user: state.user?.id,
      sessionId: state.sessionId,
    }));
  }
  
  return result;
};

// Export reducer
export default authSlice.reducer;