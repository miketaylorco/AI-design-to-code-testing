# My Blog - Figma to Code Implementation

A React + Vite blog application built from Figma designs using the Figma MCP server.

## Features

- **Blog Index Page** - List of blog post teasers with date, headline, and description
- **Blog Article Page** - Full article view with header and body content
- **Light/Dark Mode Toggle** - Theme switcher with persistent state
- **Responsive Design** - 12-column grid system with design tokens
- **Navigation** - React Router for seamless page transitions

## Design System

The application uses CSS custom properties for:

- **Colors**: Background, content, headings, accent colors
- **Typography**: Onest font family (400, 600, 700, 800 weights)
- **Spacing**: Consistent spacing scale
- **Layout**: 12-column grid, gutters, gaps

## Project Structure

```
src/
├── assets/
│   └── icons/          # SVG icons from Figma
├── components/
│   ├── BlogArticleBody.jsx
│   ├── BlogArticleHeader.jsx
│   ├── BlogHeader.jsx
│   ├── BlogTeaserItem.jsx
│   ├── IconArrowLeft.jsx
│   ├── IconMoon.jsx
│   ├── IconSun.jsx
│   ├── Logo.jsx
│   └── ModeSwitcher.jsx
├── context/
│   └── ThemeContext.jsx # Theme management
├── data/
│   └── blogData.js      # Sample blog posts
├── pages/
│   ├── BlogArticle.jsx
│   └── BlogIndex.jsx
├── App.jsx              # Router setup
├── main.jsx             # Entry point
└── index.css            # Design tokens & global styles
```

## Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

The app will be available at http://localhost:5173/

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm preview
```

## Components

### Icon Components
- `IconSun` - Sun icon for light mode
- `IconMoon` - Moon icon for dark mode
- `IconArrowLeft` - Back arrow icon

### Layout Components
- `Logo` - Blog logo with variants (default, with-back)
- `ModeSwitcher` - Theme toggle button
- `BlogHeader` - Page header with logo and mode switcher

### Content Components
- `BlogTeaserItem` - Blog post preview card
- `BlogArticleHeader` - Article title section
- `BlogArticleBody` - Article content area

### Pages
- `BlogIndex` - Home page with blog post list
- `BlogArticle` - Individual article page

## Customization

### Adding Blog Posts

Edit `src/data/blogData.js` to add or modify blog posts:

```js
{
  id: 6,
  date: '2 January 2025',
  headline: 'Your headline here',
  description: 'Teaser description...',
  leadParagraph: 'Opening paragraph...',
  paragraphs: ['Paragraph 1...', 'Paragraph 2...']
}
```

### Modifying Design Tokens

Update CSS variables in `src/index.css`:

```css
:root {
  --background-default: #f7f7f7;
  --heading-default: #e50063;
  /* ... more tokens */
}
```

## Technologies

- React 19
- Vite 7
- React Router 7
- CSS Custom Properties
- Google Fonts (Onest)

## License

ISC
