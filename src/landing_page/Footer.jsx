import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row g-5">

          {/* Logo & About */}
          <div className="col-lg-4">
            <div className="footer-logo">
              <h4>ASHRAYA</h4>
              <span>ESTATES</span>
            </div>

            <p className="footer-text">
              Ashraya Estates is committed to creating premium real estate
              spaces in Bangalore, offering legally verified gated communities
              representing unparalleled capital growth.
            </p>

            <div className="social-icons">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5>QUICK LINKS</h5>
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Our Projects</li>
              <li>Key Services</li>
              <li>Testimonials</li>
              <li>FAQ Help</li>
            </ul>
          </div>

          {/* Projects */}
          <div className="col-lg-2 col-md-6">
            <h5>OUR PROJECTS</h5>
            <ul>
              <li>ARIKA Premium Plots</li>
              <li>Ashraya Celebration</li>
              <li>Doddaballapur Layouts</li>
              <li>Yelahanka Apartments</li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-2 col-md-6">
            <h5>SERVICES</h5>
            <ul>
              <li>Residential Layouts</li>
              <li>Luxury Townships</li>
              <li>Clear Title Auditing</li>
              <li>Site Liaison Support</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-2 col-md-6">
            <h5>CONTACT US</h5>

            <div className="contact-item">
              <strong>CALL:</strong>
              <p>+91 75410 14101</p>
            </div>

            <div className="contact-item">
              <strong>EMAIL:</strong>
              <p>ashrayaestates@gmail.com</p>
            </div>

            <div className="contact-item">
              <strong>OFFICE:</strong>
              <p>Bengaluru, Karnataka</p>
            </div>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          <p>
            © 2026 Ashraya Estates. All Rights Reserved.
          </p>

          <button
            className="top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;