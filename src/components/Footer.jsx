import React from "react";

export default function Footer() {
  // Smooth scroll to top when Home is clicked
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-dark text-white py-5 mt-5">
      <div className="container">
        <div className="row text-center text-md-start align-items-start">
          {/* Left: Company Info */}
          <div className="col-md-5 mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">EX-US Duvets</h5>
            <p className="mb-1">
              📍 <strong>Nairobi, Iconic Plaza</strong> | 🏬 <strong>Thika Town Branch</strong>
            </p>
            <p className="small mb-0">
              We are a licensed bedding company specializing in high-quality duvets shipped directly from the U.S.  
              We offer <strong>nationwide delivery within 72 hours</strong>, ensuring comfort and quality wherever you are.
            </p>
          </div>

          {/* Middle: About Us */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">About Us</h6>
            <p className="small mb-0">
              At <strong>EX-US Duvets</strong>, our mission is to bring world-class comfort to Kenyan homes.  
              Visit our physical shop or connect with us online for convenient, reliable service.  
              Click any of our social icons below to reach us directly.
            </p>
          </div>

          {/* Right: Home & Socials */}
          <div className="col-md-3 text-md-end text-center">
            {/* Home Button */}
            <button
              onClick={handleScrollToTop}
              className="btn btn-outline-light btn-sm mb-3 d-inline-flex align-items-center"
              title="Back to Home"
            >
              <i className="bi bi-house-door-fill me-2 fs-5"></i> Home
            </button>

            {/* Social Icons with labels */}
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              {/* WhatsApp */}
              <div className="text-center">
                <a
                  href="https://wa.me/254712345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat with us on WhatsApp"
                  className="text-success fs-3"
                >
                  <i className="bi bi-whatsapp"></i>
                </a>
                <div className="small mt-1 text-white">WhatsApp</div>
              </div>

              {/* TikTok */}
              <div className="text-center">
                <a
                  href="https://www.tiktok.com/@exusduvets"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Follow us on TikTok"
                  className="text-white fs-3"
                >
                  <i className="bi bi-tiktok"></i>
                </a>
                <div className="small mt-1 text-white">TikTok</div>
              </div>

              {/* Facebook */}
              <div className="text-center">
                <a
                  href="https://www.facebook.com/EXUSDuvets"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Find us on Facebook"
                  className="text-primary fs-3"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <div className="small mt-1 text-white">Facebook</div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-secondary my-4" />

        {/* Copyright */}
        <div className="text-center small text-secondary">
          &copy; {new Date().getFullYear()} EX-US Duvets. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
