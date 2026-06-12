import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      
      {/* Logo */}
      <div>
        <h1 className="text-2xl font-bold">
          Smart India
        </h1>
        <p className="text-sky-400 text-xs tracking-wider">
          Civic Connect
        </p>
      </div>

      {/* Navigation Links */}
      <ul className="flex gap-8 text-lg font-medium">
        <li>
          <Link
            to="/"
            className="hover:text-sky-400 transition duration-300"
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className="hover:text-sky-400 transition duration-300"
          >
            About
          </Link>
        </li>

        <li>
          <Link
            to="/faq"
            className="hover:text-sky-400 transition duration-300"
          >
            FAQ
          </Link>
        </li>

        <li>
          <Link
            to="/login"
            className="hover:text-sky-400 transition duration-300"
          >
            Login
          </Link>
        </li>

        <li>
          <Link
            to="/register"
            className="bg-sky-500 px-4 py-2 rounded-lg hover:bg-sky-600 transition duration-300"
          >
            Register
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;