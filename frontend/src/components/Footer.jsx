import React from "react";
import "./footer.css";
import { FaFacebook, FaTwitter, FaGlobe } from "react-icons/fa";

function Footer() {
  return (
    <footer>
      
      <div className="footer-top">
        <div className="footer-section">
          <h4>COMPANY</h4>
          <ul>
            <li><a href="/about">About us</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="/privacy">Privacy</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>WORK WITH US</h4>
          <ul>
            <li><a href="/authors">Authors</a></li>
            <li><a href="/advertise">Advertise</a></li>
            <li><a href="/blog">Authors & ads blog</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>CONNECT</h4>
          <div className="footer-social">
            <a href="https://yourwebsite.com" target="_blank" rel="noopener noreferrer">
              <FaGlobe />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      
      <div className="footer-apps">
        <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/App_Store_badge_EN.svg"
            alt="App Store"
          />
        </a>
        <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
          />
        </a>
      </div>


      
      <p className="footer-bottom">© 2025 Goodreads, Inc. Desktop version</p>
    </footer>
  );
}

export default Footer;
