import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <NavLink to="/search" className="navbar-brand" aria-label="CineVault home">
        <span className="brand-badge">▶</span>
        <span>CineVault</span>
      </NavLink>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/search" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Discover
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          My List
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
