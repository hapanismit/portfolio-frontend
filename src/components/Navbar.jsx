import { useEffect, useState } from 'react';

const links = ['about', 'skills', 'experience', 'education', 'contact'];

// index.html sets data-theme before React loads (no flash); start from that value.
const initialTheme = () => document.documentElement.dataset.theme || 'dark';

export default function Navbar({ name }) {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <header className="navbar">
      <a href="#about" className="brand">{name}</a>
      <div className="nav-right">
        <nav>
          {links.map((l) => (
            <a key={l} href={`#${l}`}>{l[0].toUpperCase() + l.slice(1)}</a>
          ))}
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(next)}
          aria-label={`Switch to ${next} mode`}
          title={`Switch to ${next} mode`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
