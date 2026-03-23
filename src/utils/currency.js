/**
 * Currency utility functions
 * Fixed exchange rate for NPR ↔ USD conversion
 */

// Fixed exchange rate: 1 USD = 133 NPR
export const EXCHANGE_RATE = 133;

/**
 * Convert NPR to USD
 * @param {number} npr - Amount in NPR
 * @returns {number} Amount in USD
 */
export const nprToUsd = (npr) => {
  return Math.round((npr / EXCHANGE_RATE) * 100) / 100;
};

/**
 * Convert USD to NPR
 * @param {number} usd - Amount in USD
 * @returns {number} Amount in NPR
 */
export const usdToNpr = (usd) => {
  return Math.round(usd * EXCHANGE_RATE);
};

/**
 * Format price with currency symbol
 * @param {number} amount - Price amount
 * @param {string} currency - 'NPR' or 'USD'
 * @returns {string} Formatted price string
 */
export const formatPrice = (amount, currency = 'NPR') => {
  if (currency === 'USD') {
    return `$${amount.toFixed(2)}`;
  }
  return `NPR ${amount.toLocaleString()}`;
};

/**
 * Get display price based on selected currency
 * @param {number} priceNPR - Price in NPR
 * @param {string} currency - 'NPR' or 'USD'
 * @returns {string} Formatted display price
 */
export const getDisplayPrice = (priceNPR, currency = 'NPR') => {
  if (currency === 'USD') {
    return formatPrice(nprToUsd(priceNPR), 'USD');
  }
  return formatPrice(priceNPR, 'NPR');
};
