import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        📚 Book<span>Hive</span>
      </NavLink>

      <nav>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {[["Home", "/"], ["Collection", "/collection"], ["About", "/about"], ["Contact", "/contact"]].map(
            ([label, path]) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            )
          )}
        </ul>
      </nav>

      <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
