import React, { useState } from 'react';
import { useTheme } from '../themes/ThemeContext';

export const Contact: React.FC = () => {
  const { theme, isTransitioning } = useTheme();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2500); // Hide message after 2.5s
  };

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
        <h1>Contact</h1>
        <p>
          Email us at:{" "}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=kaakashbabu@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: theme.color }}
          >
            kaakashbabu@gmail.com
          </a>
        </p>
        <section style={{ marginTop: 32 }}>
          <h2>Contact Form</h2>
          <form
            style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400 }}
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Your Name"
              style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc', fontFamily: theme.fontFamily }}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc', fontFamily: theme.fontFamily }}
              required
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc', fontFamily: theme.fontFamily }}
              required
            />
            <button
              type="submit"
              style={{
                ...theme.button,
                padding: '0.5rem 1.5rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: 'none'
              }}
            >
              Send
            </button>
            {sent && (
              <div style={{
                marginTop: 8,
                color: 'green',
                fontWeight: 600,
                transition: 'opacity 0.3s'
              }}>
                Message sent!
              </div>
            )}
          </form>
        </section>
        <section style={{ marginTop: 32 }}>
          <h2>Our Address</h2>
          <address>
            477, Thirunagar,<br />
            625006, Madurai, Tamil Nadu, India<br />
<a
  href="https://www.google.com/maps/place/477+Thirunagar,+Madurai,+Tamil+Nadu/@9.9192,78.1191,15z/data=!4m5!3m4!1s0x0:0x0!8m2!3d9.9192!4d78.1191"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    color: theme.color,
    background: '#e3e3e3',
    padding: '6px 16px',
    borderRadius: 20,
    textDecoration: 'none',
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'background 0.2s',
  }}
  onMouseOver={e => (e.currentTarget.style.background = '#ffd700')}
  onMouseOut={e => (e.currentTarget.style.background = '#e3e3e3')}
>
  <span role="img" aria-label="map pin">📍</span>
  View on Google Maps
</a>
          </address>
        </section>
      </main>
    </div>
  );
};