import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <nav>
      <ul className="menu">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/courses">Course</NavLink>
        </li>
        <li>
          <NavLink to="/products">Products</NavLink>
        </li>
        <li>
          <NavLink to="/about-us">About us</NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
