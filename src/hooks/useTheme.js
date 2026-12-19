import { useContext } from 'react';
import { ThemeContext } from '../context/themeContextValue';

/**
 * Access current theme ('dark' | 'light') and toggleTheme helper.
 */
export const useTheme = () => useContext(ThemeContext);
