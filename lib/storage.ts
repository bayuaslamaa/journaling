import { Trade, AppSettings } from '@/types/trade';

const TRADES_KEY = 'trading-journal-trades';
const SETTINGS_KEY = 'trading-journal-settings';

// Default settings
const DEFAULT_SETTINGS: AppSettings = {
  dailyTarget: 1000000, // Rp 1,000,000
  monthlyTarget: 30000000, // Rp 30,000,000
};

/**
 * Get all trades from LocalStorage
 */
export function getTrades(): Trade[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(TRADES_KEY);
    if (!data) return [];
    return JSON.parse(data) as Trade[];
  } catch (error) {
    console.error('Error reading trades from localStorage:', error);
    return [];
  }
}

/**
 * Save a new trade to LocalStorage
 */
export function saveTrade(trade: Trade): void {
  if (typeof window === 'undefined') return;
  
  try {
    const trades = getTrades();
    trades.push(trade);
    // Sort by timestamp descending (newest first)
    trades.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    localStorage.setItem(TRADES_KEY, JSON.stringify(trades));
  } catch (error) {
    console.error('Error saving trade to localStorage:', error);
  }
}

/**
 * Update an existing trade
 */
export function updateTrade(id: string, updates: Partial<Trade>): void {
  if (typeof window === 'undefined') return;
  
  try {
    const trades = getTrades();
    const index = trades.findIndex(t => t.id === id);
    if (index !== -1) {
      trades[index] = { ...trades[index], ...updates };
      localStorage.setItem(TRADES_KEY, JSON.stringify(trades));
    }
  } catch (error) {
    console.error('Error updating trade in localStorage:', error);
  }
}

/**
 * Delete a trade by ID
 */
export function deleteTrade(id: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const trades = getTrades();
    const filtered = trades.filter(t => t.id !== id);
    localStorage.setItem(TRADES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting trade from localStorage:', error);
  }
}

/**
 * Get app settings from LocalStorage
 */
export function getSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    if (!data) return DEFAULT_SETTINGS;
    return JSON.parse(data) as AppSettings;
  } catch (error) {
    console.error('Error reading settings from localStorage:', error);
    return DEFAULT_SETTINGS;
  }
}

/**
 * Save app settings to LocalStorage
 */
export function saveSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings to localStorage:', error);
  }
}

/**
 * Clear all data (for testing/reset)
 */
export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(TRADES_KEY);
    localStorage.removeItem(SETTINGS_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
}
