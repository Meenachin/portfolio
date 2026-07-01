
import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-20 py-6">

      <div className="text-3xl font-bold">
      Creator
      </div>

   <ul className="flex gap-10">

  <NavLink
    to="/"
    className={({ isActive }) =>
      isActive
        ? "text-purple-500 border-b-2 border-purple-500 pb-2"
        : "hover:text-purple-500"
    }
  >
    Home
  </NavLink>

  <NavLink
    to="/about"
    className={({ isActive }) =>
      isActive
        ? "text-purple-500 border-b-2 border-purple-500 pb-2"
        : "hover:text-purple-500"
    }
  >
    About
  </NavLink>
 <NavLink
    to="/services"
    className={({ isActive }) =>
      isActive
        ? "text-purple-500 border-b-2 border-purple-500 pb-2"
        : "hover:text-purple-500"
    }
  >
   Services
  </NavLink>
  <NavLink
    to="/contact"
    className={({ isActive }) =>
      isActive
        ? "text-purple-500 border-b-2 border-purple-500 pb-2"
        : "hover:text-purple-500"
    }
  >
    Contact
  </NavLink>

</ul>
     
    </nav>
  );
}

export default Navbar;