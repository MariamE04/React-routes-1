
import { NavLink, Link } from "react-router";

function Header() {
  return (
    <nav>
      {/* NavLink makes it easy to show active states */}
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "active" : ""
        }
      >
        Home
      </NavLink>

      <Link to="/concerts/salt-lake-city">Concerts</Link>
      // className
    <NavLink
     to="/messages"
     className={({ isActive }) =>isActive ? "text-red-500" : "text-black"}
>
     Messages
    </NavLink>
    </nav>
  );
}

export default Header;
