import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const openModal = (imgSrc) => setModalImage(imgSrc);
  const closeModal = () => setModalImage(null);

  const images = [
    { src: "/images/duvet 1.jpg", alt: "Duvet 1" },
    { src: "/images/duvet2.jpg", alt: "Duvet 2" },
    { src: "/images/duvet3.jpg", alt: "Duvet 3" },
  ];

  return (
    <>
      {/* Navbar Section */}
      <nav className="navbar navbar-light bg-white shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">EX-US Duvets</Link>

          {/* Hamburger Button */}
          <button
            className="navbar-toggler"
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible Links */}
          <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/profile" onClick={() => setIsMenuOpen(false)}>Profile</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Home Content */}
      <div className="text-center py-5 bg-light">
        <h1 className="display-4">Welcome to Mercy Textile</h1>
        <p className="lead">Quality duvets and bedding shipped from the US</p>

        <div className="container mt-4">
          <div className="row justify-content-center">
            {images.map((img, idx) => (
              <div key={idx} className="col-10 col-sm-6 col-md-4 mb-3">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="img-fluid rounded shadow"
                  style={{ cursor: "pointer" }}
                  onClick={() => openModal(img.src)}
                />
              </div>
            ))}
          </div>
        </div>

        <Link to="/products" className="btn btn-primary btn-lg mt-4">
          Shop Now
        </Link>
      </div>

      {/* Image Modal */}
      {modalImage && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content bg-transparent border-0">
              <button
                type="button"
                className="btn btn-light btn-sm position-absolute top-0 end-0 m-3"
                onClick={closeModal}
              >
                &times;
              </button>
              <img
                src={modalImage}
                alt="Full View"
                className="img-fluid rounded mx-auto d-block"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
