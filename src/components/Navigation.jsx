import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <header>
      <div className="container">
        <div className="logo">🏠 MyApp</div>
        <nav>
          <NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>
            Home
          </NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>
            About
          </NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? 'active' : ''}>
            Products
          </NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navigation;