import { createContext, useContext, useState } from 'react';
import { nprToUsd, formatPrice } from '../utils/currency';

/**
 * CurrencyContext
 * Provides currency state (NPR/USD) and conversion helpers site-wide
 */
const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('NPR');

  // Toggle between NPR and USD
  const toggleCurrency = () => {
    setCurrency((prev) => (prev === 'NPR' ? 'USD' : 'NPR'));
  };

  // Convert and format an NPR price to the selected currency
  const convertPrice = (priceNPR) => {
    if (currency === 'USD') {
      return formatPrice(nprToUsd(priceNPR), 'USD');
    }
    return formatPrice(priceNPR, 'NPR');
  };

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

/**
 * Custom hook to access currency context
 */
export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};

export default CurrencyContext;
