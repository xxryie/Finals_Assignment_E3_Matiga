import { NavLink } from 'react-router-dom'
import ThemeSwitcher from './ThemeSwitcher'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__logo">XY'S PORTFOLIO</div>
      <div className="navbar__links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `navbar__link ${isActive ? 'active' : ''}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `navbar__link ${isActive ? 'active' : ''}`
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `navbar__link ${isActive ? 'active' : ''}`
          }
        >
          Contact
        </NavLink>
        <ThemeSwitcher />
      </div>
    </nav>
  )
}
