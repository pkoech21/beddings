import React, { useEffect, useState } from "react";
import axios from "axios";
import { Modal, Button, Carousel, Spinner } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  // Categories in desired order
  const categories = [
    "Heavy Duvet",
    "Light Duvet",
    "Woolen Duvet",
    "Mattress Cover",
    "Bedsheet",
  ];

  useEffect(() => {
    fetchProducts();
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://beddings-backend.onrender.com/api/products");
      const dataWithParsedImages = res.data.map((p) => ({
        ...p,
        images: typeof p.images === "string" ? JSON.parse(p.images) : p.images,
      }));
      setProducts(dataWithParsedImages);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  // Filter products by search term
  const filterProducts = (category) => {
    return products.filter(
      (p) =>
        p.type === category &&
        (p.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  // 🛒 Add to Cart function
  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${product.type} added to cart`);
  };

  // 💰 Buy Now function
  const handleBuyNow = (product) => {
  navigate("/order", { state: { product } }); // ✅ Pass product details to Order page
};

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold text-primary">
        Our Premium Beddings
      </h2>

      {/* Search Bar */}
      <div className="row justify-content-center mb-4">
        <div className="col-10 col-md-6">
          <input
            type="text"
            className="form-control form-control-lg shadow-sm"
            placeholder="Search products (e.g. Heavy Duvet, Light Duvet, Bedsheet)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3 text-muted">Loading products...</p>
        </div>
      ) : (
        <>
          {categories.map((category) => {
            const filtered = filterProducts(category);
            if (filtered.length === 0) return null;

            return (
              <div key={category} className="mb-5">
                <h4 className="mb-3 text-secondary">{category}</h4>
                <div className="row g-4">
                  {filtered.map((product) => (
                    <div
                      key={product._id}
                      className="col-12 col-sm-6 col-md-4 col-lg-3"
                    >
                      <div className="card h-100 shadow-sm border-0 text-center">
                        <img
                          src={`http://localhost:5000/uploads/${product.images[0]}`}
                          className="card-img-top rounded-top"
                          alt={product.type}
                          style={{ height: "200px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                          <h6 className="fw-bold">{product.type}</h6>
                          <p className="text-success fw-bold">
                            KSh {Number(product.price).toLocaleString()}
                          </p>
                          <div className="d-flex justify-content-center gap-2">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => setSelectedProduct(product)}
                            >
                              View
                            </Button>
                            <Button
                              variant="outline-success"
                              size="sm"
                              onClick={() => addToCart(product)}
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* If search term but no matching products */}
          {searchTerm &&
            products.filter(
              (p) =>
                p.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.description.toLowerCase().includes(searchTerm.toLowerCase())
            ).length === 0 && (
              <p className="text-center text-muted">
                Product currently unavailable
              </p>
            )}
        </>
      )}

      {/* Product Modal */}
      {selectedProduct && (
        <Modal
          show={true}
          onHide={() => setSelectedProduct(null)}
          centered
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedProduct.type}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedProduct.images?.length > 0 && (
              <Carousel>
                {selectedProduct.images.map((img, index) => (
                  <Carousel.Item key={index}>
                    <img
                      src={`https://beddings-backend.onrender.com//uploads/${img}`}
                      className="d-block w-100 rounded"
                      alt={`Slide ${index + 1}`}
                      style={{ height: "400px", objectFit: "cover" }}
                    />
                  </Carousel.Item>
                ))}
              </Carousel>
            )}
            <div className="mt-3">
              <p>
                <strong>Description: </strong> {selectedProduct.description}
              </p>
              <p>
                <strong>Price:</strong> KSh{" "}
                {Number(selectedProduct.price).toLocaleString()}
              </p>
              <p>
                <strong>Stock:</strong> {selectedProduct.stock} items
              </p>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setSelectedProduct(null)}
            >
              Close
            </Button>
            <Button
              variant="success"
              onClick={() => handleBuyNow(selectedProduct)}
            >
              Buy Now
            </Button>
            <Button
              variant="primary"
              onClick={() => addToCart(selectedProduct)}
            >
              Add to Cart
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
}
