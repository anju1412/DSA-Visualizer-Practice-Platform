import { NavLink } from "react-router-dom";
import "./Navbar.css"; // keep if you want extra styles

function Navbar() {
  return (
    <nav className="bg-blue-700 px-6 py-3 flex gap-6 shadow-md">
      <NavLink
        to="/"
        className={({ isActive }) =>
          (isActive ? "text-yellow-300 font-bold" : "text-white") +
          " navbar-link"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/visualizer"
        className={({ isActive }) =>
          (isActive ? "text-yellow-300 font-bold" : "text-white") +
          " navbar-link"
        }
      >
        Visualizer
      </NavLink>
      <NavLink
        to="/practice"
        className={({ isActive }) =>
          (isActive ? "text-yellow-300 font-bold" : "text-white") +
          " navbar-link"
        }
      >
        Practice
      </NavLink>
    </nav>
  );
}

export default Navbar;
