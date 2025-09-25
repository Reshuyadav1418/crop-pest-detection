import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-light text-dark mt-5">
      <div className="container py-5">
        <div className="row">
          
          {/* Left Section */}
          <div className="col-md-3">
            <h2 className="text-success fw-bold">🌱 AgriVision</h2>
            <p className="small">Seeds to Market</p>
            <p className="fw-bold">Download Farmer App</p>
            <img
              src="/qr-code.png"  // ✅ apna QR code yaha lagao
              alt="QR Code"
              className="img-fluid border"
              style={{ maxWidth: "120px" }}
            />
            <p className="small mt-2">Or Visit our Kisan Website</p>
          </div>

          {/* More Links */}
          <div className="col-md-3">
            <h5 className="fw-bold mb-3">More Links</h5>
            <ul className="list-unstyled small">
              <li>Know your soil</li>
              <li>Agri Input</li>
              <li>Agri Output</li>
              <li>Health & Growth</li>
              <li>Advisory</li>
              <li>Farm Intelligence</li>
              <li>Agri Financing</li>
              <li>Solution for Farmers</li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="col-md-3">
            <h5 className="fw-bold mb-3">Navigation</h5>
            <ul className="list-unstyled small">
              <li>About us</li>
              <li>Farmers</li>
              <li>Micro-Entrepreneur</li>
              <li>Institutional Buyers</li>
              <li>Our Network</li>
              <li>Engineering</li>
              <li>Farm Book</li>
              <li>Careers</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="col-md-3">
            <h5 className="fw-bold mb-3">Connect with us</h5>
            <div className="d-flex gap-3 mb-3">
              <FaTwitter className="text-primary fs-4" />
              <FaFacebook className="text-primary fs-4" />
              <FaInstagram className="text-danger fs-4" />
              <FaLinkedin className="text-info fs-4" />
              <FaYoutube className="text-danger fs-4" />
            </div>
            <div className="d-flex align-items-center gap-2 small">
              <FaEnvelope />
              <span>contact@agrivision.in</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white border-top text-center py-3 small">
        © AgriVision 2025 | 
        <a href="#" className="px-2 text-decoration-none">Privacy Policy</a> | 
        <a href="#" className="px-2 text-decoration-none">Terms & Conditions</a> | 
        <a href="#" className="px-2 text-decoration-none">Responsible Disclosure</a> | 
        All rights reserved
      </div>
    </footer>
  );
}

export default Footer;
