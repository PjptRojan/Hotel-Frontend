/**
 * Seasonal pricing utility
 * Peak season: October–November and March–April
 * Peak season multiplier: 1.3x base price
 */

// Peak season months (0-indexed: 0 = January, 11 = December)
const PEAK_MONTHS = [2, 3, 9, 10]; // March, April, October, November

/**
 * Check if a given date falls in peak season
 * @param {Date} date - Date to check (defaults to current date)
 * @returns {boolean} true if peak season
 */
export const isPeakSeason = (date = new Date()) => {
  const month = date.getMonth();
  return PEAK_MONTHS.includes(month);
};

/**
 * Get the current season label
 * @param {Date} date - Date to check (defaults to current date)
 * @returns {string} 'Peak Season' or 'Regular Season'
 */
export const getSeasonLabel = (date = new Date()) => {
  return isPeakSeason(date) ? 'Peak Season' : 'Regular Season';
};

/**
 * Get price adjusted for season
 * @param {number} basePriceNPR - Base price in NPR
 * @param {number} peakPriceNPR - Peak price in NPR
 * @param {Date} date - Date to check (defaults to current date)
 * @returns {number} Adjusted price in NPR
 */
export const getSeasonalPrice = (basePriceNPR, peakPriceNPR, date = new Date()) => {
  return isPeakSeason(date) ? peakPriceNPR : basePriceNPR;
};

/**
 * Get peak months as readable strings
 * @returns {string[]} Array of peak month names
 */
export const getPeakMonthNames = () => {
  return ['March', 'April', 'October', 'November'];
};
