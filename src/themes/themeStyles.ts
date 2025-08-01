// src/themes/themeStyles.ts

export const themes = {
  theme1: {
    name: 'theme1',
    background: '#f9f9f9',
    color: '#222',
    fontFamily: 'Inter, Arial, sans-serif',
    layout: 'minimal',
    button: {
      background: '#222',
      color: '#fff',
      borderRadius: '4px',
    },
    card: {
      background: '#fff',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      borderRadius: '8px',
    },
  },
  theme2: {
    name: 'theme2',
    background: '#181818',
    color: '#f1f1f1',
    fontFamily: 'Merriweather, serif',
    layout: 'sidebar',
    button: {
      background: '#f1f1f1',
      color: '#181818',
      borderRadius: '0px',
    },
    card: {
      background: '#232323',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      borderRadius: '0px',
    },
  },
  theme3: {
    name: 'theme3',
    background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    color: '#2d2d2d',
    fontFamily: '"Pacifico", cursive',
    layout: 'card-grid',
    button: {
      background: '#ff6f61',
      color: '#fff',
      borderRadius: '20px',
    },
    card: {
      background: '#fffbe7',
      boxShadow: '0 4px 16px rgba(255,111,97,0.15)',
      borderRadius: '20px',
    },
  },
};