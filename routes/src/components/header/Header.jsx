import { NavLink } from "react-router";
import './header.css';

// Header.jsx – navigation
const Header = () => {
  return (
    <>
      <nav className="header">
        <li>

{/*NavLink er en link-komponent, som ændrer URL'en og opdaterer <Outlet /> uden reload. */}
        <NavLink to="/" end>  {/*end betyder: Linket er kun aktivt, hvis stien matcher præcist (/books vs /books/123).*/}
          Home
        </NavLink>
        </li>
        <li>
        <NavLink to="/books" end>
        Book list
        </NavLink>
        </li>
        <li>
        <NavLink to="/demo">Demo</NavLink>
        </li>
        <li>
        <NavLink to="/dynamic/Somererefgefef">Dynamic</NavLink>
        </li>
        <li><NavLink to="/add-book">Add Book</NavLink></li>
        <li><NavLink to="/find-book">Find Book</NavLink></li>
      
      </nav>
    </>
  );
};
export default Header;

{/*Aktiv link styling kan håndteres med .active i CSS. */}