import { Link } from "react-router-dom";
import "./style/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>MyProject</h2>
          <p>Building modern web applications with React and Node.js.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-section">
          <h3>Services</h3>
          <a href="#">Web Development</a>
          <a href="#">Mobile Apps</a>
          <a href="#">UI/UX Design</a>
          <a href="#">Consulting</a>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 Bahirdar, Ethiopia</p>
          <p>📞 +251 9XX XXX XXX</p>
          <p>
            <a href="getnetamre123@gmail.com" title="email">
              {" "}
              ✉ getnetamare123@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 MyProject. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
