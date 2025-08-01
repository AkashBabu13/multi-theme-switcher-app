import React from 'react';
import { useTheme } from '../themes/ThemeContext';

export const About: React.FC = () => {
  const { theme, isTransitioning } = useTheme();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: theme.background,
        color: theme.color,
        fontFamily: theme.fontFamily,
        transition: 'all 0.4s',
        opacity: isTransitioning ? 0.5 : 1,
        paddingTop: 80,
      }}
    >
      <main style={{ maxWidth: 900, margin: '0 auto', padding: 32 }}>
        <h1>About</h1>
        <p>
          This is a demo multi-theme React app built using TypeScript and styled-components.
        </p>
        <section style={{ marginTop: 32 }}>
          <h2>Our Mission</h2>
          <p>
            To provide beautiful, customizable, and accessible web applications for everyone.
          </p>
        </section>
        <section style={{ marginTop: 32 }}>
          <h2>Features</h2>
          <ul>
            <li>Three distinct themes</li>
            <li>Responsive layouts</li>
            <li>Theme persistence</li>
            <li>API integration</li>
            <li>Animated transitions</li>
          </ul>
        </section>
        <section style={{ marginTop: 32 }}>
          <h2>Meet the Team</h2>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ ...theme.card, padding: 16, minWidth: 180 }}>
              <strong>Akash</strong>
              <p>Developer</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};