import { Link } from "react-router-dom";
import "../styles/Navbar.css";


export default function Navbar() {
  return (
    <>
      <header>
        <Link to="/" className="logo unstyled-link">
          bhaskar v b
        </Link>

        <nav>
          <Link to="/skills" className="unstyled-link">skills</Link>
          <p>projects</p>
        </nav>
      </header>
    </>
  );
}
