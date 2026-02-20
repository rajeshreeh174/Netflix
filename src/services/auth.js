import { STORAGE_KEYS } from '../utils/constants';

/**
 * Authentication service for managing user sessions
 */

/**
 * Generate a mock auth token
 * @returns {string} - Mock token
 */
const generateMockToken = () => {
  return `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Store user data in localStorage
 * @param {object} userData - User data object
 * @param {string} token - Auth token
 */
export const storeUserSession = (userData, token) => {
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
};

/**
 * Get stored auth token
 * @returns {string|null} - Auth token or null
 */
export const getAuthToken = () => {
  return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
};

/**
 * Get stored user data
 * @returns {object|null} - User data or null
 */
export const getUserData = () => {
  const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
  return userData ? JSON.parse(userData) : null;
};

/**
 * Check if user is authenticated
 * @returns {boolean} - True if authenticated
 */
export const isAuthenticated = () => {
  return !!getAuthToken();
};

/**
 * Clear user session
 */
export const clearUserSession = () => {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER_DATA);
};

/**
 * Register a new user
 * @param {object} userData - User registration data
 * @returns {object} - User data with token
 */
export const registerUser = (userData) => {
  // Check if user already exists
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
  const userExists = existingUsers.find((user) => user.email === userData.email);

  if (userExists) {
    throw new Error('User with this email already exists');
  }

  // Add new user to storage
  const newUser = {
    id: Date.now().toString(),
    email: userData.email,
    password: userData.password, // In production, this should be hashed
    createdAt: new Date().toISOString(),
  };

  existingUsers.push(newUser);
  localStorage.setItem('users', JSON.stringify(existingUsers));

  // Generate token and store session
  const token = generateMockToken();
  const userSessionData = {
    id: newUser.id,
    email: newUser.email,
  };

  storeUserSession(userSessionData, token);

  return {
    user: userSessionData,
    token,
  };
};

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {object} - User data with token
 */
export const loginUser = (email, password) => {
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
  const user = existingUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Generate token and store session
  const token = generateMockToken();
  const userSessionData = {
    id: user.id,
    email: user.email,
  };

  storeUserSession(userSessionData, token);

  return {
    user: userSessionData,
    token,
  };
};
