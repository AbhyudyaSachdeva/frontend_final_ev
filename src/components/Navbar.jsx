import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../context/useTheme";

function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const watchlistCount = useSelector((state) => state.watchlist.items.length);

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?q=${encodeURIComponent(searchTerm.trim())}`);
      setMenuOpen(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={closeMenu}>
          <span aria-hidden="true">🎬</span>
          <span>
            Flicks<span className="logo-accent">y</span>
          </span>
        </Link>

        <nav className={`navbar__nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          <ul className="navbar__links">
            <li><NavLink to="/" end className="navbar__link" onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="/movies" className="navbar__link" onClick={closeMenu}>Movies</NavLink></li>
            <li><NavLink to="/tv-shows" className="navbar__link" onClick={closeMenu}>TV Shows</NavLink></li>
            <li>
              <NavLink to="/watchlist" className="navbar__link" onClick={closeMenu}>
                Watchlist
                {watchlistCount > 0 && (
                  <span className="watchlist-badge">{watchlistCount}</span>
                )}
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="navbar__actions">
          <form className="navbar__search-form" onSubmit={handleSearchSubmit}>
            <button
              type="button"
              className="navbar__icon-btn"
              onClick={() => setShowSearchInput((prev) => !prev)}
              aria-label="Toggle search"
              title="Search"
            >
              🔍
            </button>
            <input
              type="search"
              className={`navbar__search-input ${showSearchInput || searchTerm ? "visible" : ""}`}
              placeholder="Search titles..."
              aria-label="Search movies and TV shows"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>

          <button
            type="button"
            className="navbar__icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? "🌙" : "☀️"}
          </button>

          <Link to="/contact" className="navbar__profile-icon" title="Feedback" aria-label="Contact and Feedback" onClick={closeMenu}>
            👤
          </Link>

          <button
            type="button"
            className="navbar__icon-btn navbar__menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
