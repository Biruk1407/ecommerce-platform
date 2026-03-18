/**
 * Cache Service
 * Provides caching functionality for API responses and application data
 * Supports localStorage, sessionStorage, and in-memory caching
 */

class CacheService {
  constructor() {
    this.memoryCache = new Map();
    this.defaultTTL = 5 * 60 * 1000; // 5 minutes default
  }

  /**
   * Set a cache item
   * @param {string} key - Cache key
   * @param {any} value - Value to cache
   * @param {number} ttl - Time to live in milliseconds (optional)
   * @param {string} storage - Storage type: 'local', 'session', 'memory' (default: 'memory')
   */
  set(key, value, ttl = this.defaultTTL, storage = 'memory') {
    const item = {
      value,
      timestamp: Date.now(),
      ttl
    };

    switch (storage) {
      case 'local':
        try {
          localStorage.setItem(`cache_${key}`, JSON.stringify(item));
        } catch (error) {
          console.warn('localStorage not available:', error);
        }
        break;

      case 'session':
        try {
          sessionStorage.setItem(`cache_${key}`, JSON.stringify(item));
        } catch (error) {
          console.warn('sessionStorage not available:', error);
        }
        break;

      case 'memory':
      default:
        this.memoryCache.set(key, item);
        break;
    }
  }

  /**
   * Get a cache item
   * @param {string} key - Cache key
   * @param {string} storage - Storage type: 'local', 'session', 'memory'
   * @returns {any|null} - Cached value or null if not found/expired
   */
  get(key, storage = 'memory') {
    let item = null;

    switch (storage) {
      case 'local':
        try {
          const stored = localStorage.getItem(`cache_${key}`);
          item = stored ? JSON.parse(stored) : null;
        } catch (error) {
          console.warn('localStorage not available:', error);
        }
        break;

      case 'session':
        try {
          const stored = sessionStorage.getItem(`cache_${key}`);
          item = stored ? JSON.parse(stored) : null;
        } catch (error) {
          console.warn('sessionStorage not available:', error);
        }
        break;

      case 'memory':
      default:
        item = this.memoryCache.get(key) || null;
        break;
    }

    if (!item) return null;

    // Check if expired
    if (Date.now() - item.timestamp > item.ttl) {
      this.delete(key, storage);
      return null;
    }

    return item.value;
  }

  /**
   * Delete a cache item
   * @param {string} key - Cache key
   * @param {string} storage - Storage type
   */
  delete(key, storage = 'memory') {
    switch (storage) {
      case 'local':
        try {
          localStorage.removeItem(`cache_${key}`);
        } catch (error) {
          console.warn('localStorage not available:', error);
        }
        break;

      case 'session':
        try {
          sessionStorage.removeItem(`cache_${key}`);
        } catch (error) {
          console.warn('sessionStorage not available:', error);
        }
        break;

      case 'memory':
      default:
        this.memoryCache.delete(key);
        break;
    }
  }

  /**
   * Clear all cache items
   * @param {string} storage - Storage type (optional, clears all if not specified)
   */
  clear(storage) {
    if (storage === 'local') {
      try {
        Object.keys(localStorage)
          .filter(key => key.startsWith('cache_'))
          .forEach(key => localStorage.removeItem(key));
      } catch (error) {
        console.warn('localStorage not available:', error);
      }
    } else if (storage === 'session') {
      try {
        Object.keys(sessionStorage)
          .filter(key => key.startsWith('cache_'))
          .forEach(key => sessionStorage.removeItem(key));
      } catch (error) {
        console.warn('sessionStorage not available:', error);
      }
    } else if (storage === 'memory') {
      this.memoryCache.clear();
    } else {
      // Clear all storages
      this.clear('local');
      this.clear('session');
      this.memoryCache.clear();
    }
  }

  /**
   * Check if a cache item exists and is not expired
   * @param {string} key - Cache key
   * @param {string} storage - Storage type
   * @returns {boolean}
   */
  has(key, storage = 'memory') {
    return this.get(key, storage) !== null;
  }

  /**
   * Get or set cache item (cache-aside pattern)
   * @param {string} key - Cache key
   * @param {Function} fetcher - Function to fetch data if not cached
   * @param {number} ttl - Time to live
   * @param {string} storage - Storage type
   * @returns {Promise<any>}
   */
  async getOrSet(key, fetcher, ttl = this.defaultTTL, storage = 'memory') {
    let cached = this.get(key, storage);
    if (cached !== null) {
      return cached;
    }

    try {
      const data = await fetcher();
      this.set(key, data, ttl, storage);
      return data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get cache statistics
   * @returns {Object} - Cache stats
   */
  getStats() {
    const memorySize = this.memoryCache.size;

    let localSize = 0;
    let sessionSize = 0;

    try {
      localSize = Object.keys(localStorage)
        .filter(key => key.startsWith('cache_')).length;
    } catch (error) {
      // localStorage not available
    }

    try {
      sessionSize = Object.keys(sessionStorage)
        .filter(key => key.startsWith('cache_')).length;
    } catch (error) {
      // sessionStorage not available
    }

    return {
      memory: memorySize,
      localStorage: localSize,
      sessionStorage: sessionSize,
      total: memorySize + localSize + sessionSize
    };
  }

  /**
   * Clean expired items from all storages
   */
  cleanExpired() {
    // Clean memory cache
    for (const [key, item] of this.memoryCache.entries()) {
      if (Date.now() - item.timestamp > item.ttl) {
        this.memoryCache.delete(key);
      }
    }

    // Clean localStorage
    try {
      Object.keys(localStorage)
        .filter(key => key.startsWith('cache_'))
        .forEach(key => {
          const stored = localStorage.getItem(key);
          if (stored) {
            const item = JSON.parse(stored);
            if (Date.now() - item.timestamp > item.ttl) {
              localStorage.removeItem(key);
            }
          }
        });
    } catch (error) {
      // localStorage not available
    }

    // Clean sessionStorage
    try {
      Object.keys(sessionStorage)
        .filter(key => key.startsWith('cache_'))
        .forEach(key => {
          const stored = sessionStorage.getItem(key);
          if (stored) {
            const item = JSON.parse(stored);
            if (Date.now() - item.timestamp > item.ttl) {
              sessionStorage.removeItem(key);
            }
          }
        });
    } catch (error) {
      // sessionStorage not available
    }
  }
}

// Create and export singleton instance
const cacheService = new CacheService();

export default cacheService;