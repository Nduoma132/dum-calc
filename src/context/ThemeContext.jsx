import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const ThemeContext = createContext();

const themes = {
  retro: {
    name: 'retro',
    label: 'Retro',
    icon: '🖥',
    // Core surfaces
    'bg-deep': '#0a0f0a',
    'bg-surface': '#0f1a0f',
    'bg-raised': '#1a2e1a',
    // Primary text/border
    'border-primary': '#00ff00',
    'text-primary': '#00ff00',
    'text-muted': '#008800',
    // Accent roles
    'accent-primary': '#00ff00',
    'accent-hover': '#44ff44',
    'accent-active': '#00cc00',
    'danger': '#ff0044',
    'danger-hover': '#ff4466',
    // Buttons
    'btn-surface': '#0a1a0a',
    'btn-hover': '#102810',
    'btn-pressed': '#003300',
    'btn-text': '#00ff00',
    // Display
    'display-bg': '#001100',
    'display-text': '#00ff00',
    // Semantic button roles
    'operator-bg': '#ffff00',
    'operator-hover': '#ffff44',
    'operator-active': '#cccc00',
    'operator-text': '#0a0f0a',
    'function-bg': '#ff8800',
    'function-hover': '#ffaa44',
    'function-active': '#cc6600',
    'function-text': '#0a0f0a',
    'memory-bg': '#00ffff',
    'memory-hover': '#44ffff',
    'memory-text': '#0a0f0a',
    // Glow/shadow
    'glow-border': '#00ff0040',
    'glow-inset': '#00ff0020',
    'scanline': '#00000060',
  },
  modern: {
    name: 'modern',
    label: 'Modern',
    icon: '🌙',
    'bg-deep': '#0d1117',
    'bg-surface': '#161b22',
    'bg-raised': '#21262d',
    'border-primary': '#30363d',
    'text-primary': '#e6edf3',
    'text-muted': '#8b949e',
    'accent-primary': '#58a6ff',
    'accent-hover': '#79b8ff',
    'accent-active': '#388bfd',
    'danger': '#f85149',
    'danger-hover': '#ff7b72',
    'btn-surface': '#21262d',
    'btn-hover': '#30363d',
    'btn-pressed': '#3d444d',
    'btn-text': '#e6edf3',
    'display-bg': '#010409',
    'display-text': '#58a6ff',
    'operator-bg': '#d2a8ff',
    'operator-hover': '#dba8ff',
    'operator-active': '#c494ff',
    'operator-text': '#0d1117',
    'function-bg': '#ffa657',
    'function-hover': '#ffb878',
    'function-active': '#e8a04a',
    'function-text': '#0d1117',
    'memory-bg': '#3fb950',
    'memory-hover': '#56d364',
    'memory-text': '#0d1117',
    'glow-border': '#58a6ff30',
    'glow-inset': '#58a6ff10',
    'scanline': '#00000020',
  },
  amber: {
    name: 'amber',
    label: 'Amber',
    icon: '🟡',
    'bg-deep': '#1a1200',
    'bg-surface': '#2a1e00',
    'bg-raised': '#3a2a00',
    'border-primary': '#ffb700',
    'text-primary': '#ffb700',
    'text-muted': '#cc9900',
    'accent-primary': '#ffb700',
    'accent-hover': '#ffcc44',
    'accent-active': '#e6a800',
    'danger': '#ff3300',
    'danger-hover': '#ff5533',
    'btn-surface': '#1a1200',
    'btn-hover': '#2a1e00',
    'btn-pressed': '#3a2a00',
    'btn-text': '#ffb700',
    'display-bg': '#0d0800',
    'display-text': '#ffb700',
    'operator-bg': '#ffcc00',
    'operator-hover': '#ffdd44',
    'operator-active': '#e6bb00',
    'operator-text': '#1a1200',
    'function-bg': '#ff8800',
    'function-hover': '#ffaa33',
    'function-active': '#cc7700',
    'function-text': '#1a1200',
    'memory-bg': '#00ff88',
    'memory-hover': '#33ffaa',
    'memory-text': '#1a1200',
    'glow-border': '#ffb70030',
    'glow-inset': '#ffb70015',
    'scanline': '#00000040',
  },
};

export function ThemeProvider({ children, initialTheme = 'retro' }) {
  const [themeName, setThemeName] = useState(() => {
    const saved = localStorage.getItem('calc-theme');
    return saved || initialTheme;
  });

  const theme = themes[themeName];

  useEffect(() => {
    localStorage.setItem('calc-theme', themeName);
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, value]) => {
      if (key !== 'name' && key !== 'label' && key !== 'icon') {
        root.style.setProperty(`--${key}`, value);
      }
    });
  }, [themeName, theme]);

  const toggleTheme = () => {
    const names = Object.keys(themes);
    const currentIndex = names.indexOf(themeName);
    setThemeName(names[(currentIndex + 1) % names.length]);
  };

  const value = useMemo(() => ({ theme, themeName, toggleTheme, setThemeName, themes }), [theme, themeName]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}