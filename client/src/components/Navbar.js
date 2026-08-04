import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>House Rent</h2>

      <div>
        <Link to="/">
          <button>Home</button>
        </Link>

        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/register">
          <button>Register</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;