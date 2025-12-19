import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
  };

  return (
    <header className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      {/* Brand */}
      <h1 className="text-2xl font-extrabold text-indigo-600">
        ReactApp
      </h1>

      {/* Navigation */}
      <nav className="flex gap-8 text-lg font-medium">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            isActive
              ? "text-indigo-600 border-b-2 border-indigo-600"
              : "text-gray-600 hover:text-indigo-500"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/aboutpage"
          className={({ isActive }) =>
            isActive
              ? "text-indigo-600 border-b-2 border-indigo-600"
              : "text-gray-600 hover:text-indigo-500"
          }
        >
          About
        </NavLink>
      </nav>

      {/* Logout */}
      <button
        onClick={logout}
        className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
      >
        Logout
      </button>
    </header>
  );
};

export default Navbar;
