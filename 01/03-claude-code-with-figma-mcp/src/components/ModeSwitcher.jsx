import { useTheme } from '../context/ThemeContext';
import IconSun from './IconSun';
import IconMoon from './IconMoon';
import './ModeSwitcher.css';

export default function ModeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="mode-switcher"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? <IconSun /> : <IconMoon />}
    </button>
  );
}
