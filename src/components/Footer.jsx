import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <div className="footer-logo">
              <img
                src="/images/adama logo.jpg"
                alt="We Donate Adama logo"
                className="footer-logo-img"
              />
              <span>
                WE <span className="teal">DONATE</span>
              </span>
            </div>
            <p className="footer-tagline">
              Connecting compassion with verified community needs in Adama.
            </p>
            <div className="footer-social">
              <a href="#facebook" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#twitter" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#instagram" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/news">News</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get Involved</h4>
            <ul>
              <li><Link to="/signup">Donate</Link></li>
              <li><Link to="/contact">Become a Partner</Link></li>
              <li><Link to="/contact">Volunteer</Link></li>
              <li><Link to="/projects">Browse Projects</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={16} />
                <span>Adama City Administration, Oromia, Ethiopia</span>
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:info@wedonate.et">info@wedonate.et</a>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+251221112233">+251 22 111 2233</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-cta">
          <div>
            <h3>Ready to make a difference?</h3>
            <p>Every verified project starts with someone willing to help.</p>
          </div>
          <Link to="/signup" className="btn btn-accent">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>

        <div className="footer-bottom">
          <p>© 2026 We Donate — Adama City Administration. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span className="dot">•</span>
            <a href="#terms">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
