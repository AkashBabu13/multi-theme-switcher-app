# Multi-Theme Switcher App

A React + TypeScript web application featuring a dynamic theme switcher, responsive layouts, and API integration. Users can choose between three visually distinct themes, each changing colors, fonts, structure, and layout. Theme selection persists across reloads.

## Features

- **Three Unique Themes:**
  - Minimalist (light, sans-serif, simple layout)
  - Dark Sidebar (dark, serif, sidebar navigation)
  - Colorful Card Grid (playful, Google Font, card-based grid)
- **Theme Switcher:** Dropdown in the header for instant theme changes
- **Animated Transitions:** Smooth visual changes between themes
- **Responsive Design:** Works on desktop and mobile
- **API Integration:** Fetches product data from [FakeStore API](https://fakestoreapi.com/products)
- **React Router:** Multi-page navigation (Home, About, Contact)
- **Theme Persistence:** Remembers user’s theme choice using localStorage
- **Contact Form:** Includes a form with instant feedback and Google Maps integration
- **Security:** No sensitive data exposed, safe API usage, and best practices followed

## Setup

```bash
git clone <https://github.com/AkashBabu13/multi-theme-switcher-app>
cd multi-theme-switcher-app
npm install
npm start
```

## Usage

- Select a theme from the dropdown in the header.
- Browse products on the Home page.
- Explore About and Contact pages to see theme effects.
- Use the Contact form to send a message (shows confirmation).
- Click the address link to view location on Google Maps.

## Technologies

- React
- TypeScript
- Styled-components
- React Router
- Context API
