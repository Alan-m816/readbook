import { Link } from "react-router-dom";  

import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo"> 📚</div>

     
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/mybooks">My Books</Link></li>
        <li><Link to="/browse">Browse</Link></li>
        <li><Link to="/community">Community</Link></li>
      </ul>

      <div className="search-box">
        <input type="text" placeholder="Search books" />
      </div>
      <div className="auth-buttons">
         <a href="/register">Sign In</a>
         <a href="/join">Join</a>
      </div>
    </nav>
  );
}

export default Navbar;
