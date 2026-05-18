import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-bar" aria-label="Main navigation">
        <NavLink className="brand" to="/">
          <span className="brand-mark">BT</span>
          <span>Bayansulu Tulepbayeva</span>
        </NavLink>

        <div className="nav-links">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              key={link.to}
              to={link.to}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
