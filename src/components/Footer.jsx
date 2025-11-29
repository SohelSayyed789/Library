import "./footer.css";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaBook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <div className="footer-logo">
            <FaBook className="logo-icon" />
            <h2>Spark Library</h2>
          </div>
          <p className="footer-text">
            A peaceful place to read, learn and grow your knowledge every day.
          </p>

          <div className="footer-social">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Explore Books</li>
            <li>Study Rooms</li>
            <li>Membership</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: spark.library@gmail.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Pune, Maharashtra</p>
        </div>

        {/* TIMING */}
        <div className="footer-section">
          <h3>Library Hours</h3>
          <p>Mon – Fri: 7:00 AM – 10:00 PM</p>
          <p>Saturday: 8:00 AM – 8:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Spark Library. All Rights Reserved.
      </div>
    </footer>
  );
}
