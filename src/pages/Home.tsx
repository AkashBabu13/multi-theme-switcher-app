// src/pages/Home.tsx

import React, { useEffect, useState } from 'react';
import { useTheme } from '../themes/ThemeContext';

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  // add other fields if needed
};

export const Home: React.FC = () => {
  const { theme, isTransitioning } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedMenu, setSelectedMenu] = useState<'menu1' | 'menu2'>('menu1'); // NEW


  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(setProducts);
  }, []);

// Layouts
  if (theme.layout === 'sidebar') {
    return (
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        background: theme.background,
        color: theme.color,
        fontFamily: theme.fontFamily,
        transition: 'all 0.4s',
        opacity: isTransitioning ? 0.5 : 1,
        paddingTop: 80,
      }}>
        <aside style={{
          width: 220,
          background: '#222',
          color: '#fff',
          padding: 24,
          minHeight: '100vh',
        }}>
          <h2>Sidebar</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li
              style={{
                cursor: 'pointer',
                fontWeight: selectedMenu === 'menu1' ? 'bold' : 'normal',
                marginBottom: 12,
                color: selectedMenu === 'menu1' ? '#ffd700' : '#fff'
              }}
              onClick={() => setSelectedMenu('menu1')}
            >
              Menu 1
            </li>
            <li
              style={{
                cursor: 'pointer',
                fontWeight: selectedMenu === 'menu2' ? 'bold' : 'normal',
                color: selectedMenu === 'menu2' ? '#ffd700' : '#fff'
              }}
              onClick={() => setSelectedMenu('menu2')}
            >
              Menu 2
            </li>
          </ul>
        </aside>
        <main style={{ flex: 1, padding: 32 }}>
          {selectedMenu === 'menu1' ? (
            <>
              <h1>Welcome to the Store</h1>
              <p>This is a dark mode with sidebar layout.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 32 }}>
                {products.slice(0, 4).map((p) => (
                  <div key={p.id} style={{ ...theme.card, width: 200, padding: 16 }}>
                    <img src={p.image} alt={p.title} style={{ width: '100%', height: 100, objectFit: 'contain' }} />
                    <h4>{p.title}</h4>
                    <p>${p.price}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <h1>Special Offers</h1>
              <p>Here are some special offers just for you!</p>
              <ul>
                <li>50% off on selected items</li>
                <li>Buy 1 Get 1 Free on accessories</li>
                <li>Free shipping for orders above $100</li>
              </ul>
            </>
          )}
        </main>
      </div>
    );
  }


  if (theme.layout === 'card-grid') {
    return (
      <div style={{
        minHeight: '100vh',
        background: theme.background,
        color: theme.color,
        fontFamily: theme.fontFamily,
        transition: 'all 0.4s',
        opacity: isTransitioning ? 0.5 : 1,
        paddingTop: 80,
      }}>
        <main style={{ maxWidth: 1200, margin: '0 auto', padding: 32 }}>
          <h1 style={{ fontFamily: theme.fontFamily }}>Colorful Card Grid</h1>
          <p>Enjoy a playful, colorful theme with cards!</p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 24,
            marginTop: 32,
          }}>
            {products.slice(0, 8).map((p) => (
              <div key={p.id} style={{ ...theme.card, padding: 20 }}>
                <img src={p.image} alt={p.title} style={{ width: '100%', height: 120, objectFit: 'contain' }} />
                <h4>{p.title}</h4>
                <p>${p.price}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // Minimalist layout (theme1)
  return (
    <div style={{
      minHeight: '100vh',
      background: theme.background,
      color: theme.color,
      fontFamily: theme.fontFamily,
      transition: 'all 0.4s',
      opacity: isTransitioning ? 0.5 : 1,
      paddingTop: 80,
    }}>
      <main style={{ maxWidth: 700, margin: '0 auto', padding: 32 }}>
        <h1>Minimalist Theme</h1>
        <p>This is a simple, clean layout.</p>
        <ul style={{ marginTop: 32 }}>
          {products.slice(0, 5).map((p) => (
            <li key={p.id} style={{ ...theme.card, marginBottom: 12, padding: 12 }}>
              <span>{p.title}</span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
};