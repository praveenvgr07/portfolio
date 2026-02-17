# Praveen Kumar R - React Portfolio

A modern React-based portfolio website built with Vite.

## Project Structure

```
src/
  ├── components/
  │   ├── Header.jsx      (Profile & intro section)
  │   ├── About.jsx       (About & education & experience)
  │   ├── Skills.jsx      (Technical & soft skills)
  │   └── Projects.jsx    (Projects with expandable list)
  ├── App.jsx             (Main app component)
  ├── main.jsx            (React entry point)
  └── index.css           (Global styles)
```

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Then open `http://localhost:5173` in your browser.

### 3. Build for Production
```bash
npm run build
```

## Key React Concepts Used

- **Components**: Separated HTML sections into reusable React components
- **JSX**: Mixing JavaScript with HTML-like syntax
- **Hooks**: Using `useState` for interactive features (expandable projects)
- **Props**: Passing data to components (can be extended)
- **Array.map()**: Dynamically rendering lists of skills and projects

## Converting HTML to React

### What Changed:
1. **HTML files** → **JSX components** (JavaScript files with JSX syntax)
2. **CSS** → Imported as-is (same styling works in React)
3. **JavaScript logic** → **React Hooks** (useState for state management)
4. **Build tool** → **Vite** (faster development and builds)

### Example: How a simple HTML element becomes React:

**Before (HTML):**
```html
<button onclick="showMore()">Show More</button>
```

**After (React):**
```jsx
const [showMore, setShowMore] = useState(false)
<button onClick={() => setShowMore(!showMore)}>
  Show More
</button>
```

## Next Steps

- Add more interactivity (contact form, dark mode, etc.)
- Deploy to Vercel or Netlify
- Add React Router for multiple pages
- Connect to a backend API for dynamic content
