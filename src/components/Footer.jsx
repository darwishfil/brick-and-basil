import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-logo">Brick &amp; Basil</p>
          <p>Main Street, Beirut</p>
          <p>+961 1 555 012</p>
        </div>
        <div>
          <p className="footer-title">Hours</p>
          <p>Every day, 12:00 to 23:00</p>
          <p>Last order at 22:30</p>
        </div>
        <div>
          <p className="footer-title">Pages</p>
          <Link to="/menu">Menu</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <p className="container copyright">
        © {new Date().getFullYear()} Brick &amp; Basil. CSCI426 project.
      </p>
    </footer>
  );
}

export default Footer;