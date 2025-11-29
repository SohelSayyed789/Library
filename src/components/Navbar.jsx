import { Link } from "react-router-dom";
import "./Navbar.css";


export default function Navbar() {
return (
<nav className="navbar">
<h2 className="logo">Spark Library</h2>
<ul>
<li><Link to="/">Home</Link></li>
<li><Link to="/explore">Explore</Link></li>
<li><Link to="/books">Books</Link></li>
<li><Link to="/pricing">Pricing</Link></li>
<li><Link to="/contact">Contact</Link></li>
</ul>
</nav>
);
}