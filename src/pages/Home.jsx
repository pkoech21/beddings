import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="text-center py-5 bg-light">
      <h1 className="display-4">Welcome to EX-US Duvets</h1>
      <p className="lead">Quality duvets and bedding shipped from the US</p>

      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-4 mb-3">
            <img src="/images/duvet 1.jpg" alt="Duvet 1" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-4 mb-3">
            <img src="/images/duvet2.jpg" alt="Duvet 2" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-4 mb-3">
            <img src="/images/duvet3.jpg" alt="Duvet 3" className="img-fluid rounded shadow" />
          </div>
        </div>
      </div>

      <Link to="/products" className="btn btn-primary btn-lg mt-4">
        Shop Now
      </Link>
    </div>
  );
}
