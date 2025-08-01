// src/components/Header.tsx

import React from 'react';
import { useTheme } from '../themes/ThemeContext';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const { themeName, toggleTheme, theme } = useTheme();

  return (
    <header
      style={{
        background: theme.background,
        color: theme.color,
        fontFamily: theme.fontFamily,
        padding: '1rem',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: 1 }}>
        <span role="img" aria-label="logo">🎨</span> Multi-Theme App
      </div>
      <nav style={{ display: 'flex', alignItems: 'center' }}>
  <Link to="/" style={{ marginRight: '1rem', color: theme.color, textDecoration: 'none' }}>Home</Link>
  <Link to="/about" style={{ marginRight: '1rem', color: theme.color, textDecoration: 'none' }}>About</Link>
  <Link to="/contact" style={{ marginRight: '1rem', color: theme.color, textDecoration: 'none' }}>Contact</Link>
  <select
    value={themeName}
          onChange={(e) => toggleTheme(e.target.value as 'theme1' | 'theme2' | 'theme3')}
    style={{
      marginRight: '35px',
      fontFamily: theme.fontFamily,
      padding: '0.25rem 0.5rem',
      borderRadius: 20,
      border: '1px solid #ccc',
      background: '#fff',
      color: '#222'
    }}
  >
    <option value="theme1">Theme 1</option>
    <option value="theme2">Theme 2</option>
    <option value="theme3">Theme 3</option>
  </select>
</nav>
    </header>
  );
};

export default Header;