import React, { useEffect, useState } from "react";
import axios from "axios";
import { Modal, Button, Carousel, Spinner, Form } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

export default function Products() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  // Sorting order by type
  const order = ["Heavy Duvet", "Light Duvet", "Woolen Duvet", "Mattress Cover", "Bedsheet"];
  const sortedProducts = [...products].sort(
    (a, b) => order.indexOf(a.type) - order.indexOf(b.type)
  );

  // Search filter
  const filteredProducts = sortedProducts.filter(
    (p) =>
      p.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      alert("Product deleted successfully.");
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product.");
    }
  };

  const handleEditSave = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/products/${editProduct._id}`,
        editProduct,
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      alert("Product updated successfully.");
      setEditProduct(null);
      fetchProducts();
    } catch (err) {
      console.error("Error updating product:", err);
      alert("Failed to update product.");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold text-primary">Our Premium Beddings</h2>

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
        <div className="row g-4">
          {filteredProducts.map((product) => (
            <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={`http://localhost:5000/${product.images[0]}`}
                  className="card-img-top rounded-top"
                  alt={product.type}
                  style={{ height: "230px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h5 className="fw-bold">{product.type}</h5>
                  <p className="text-muted small">{product.description}</p>
                  <h6 className="text-success fw-bold">
                    KSh {Number(product.price).toLocaleString()}
                  </h6>
                  <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => setSelectedProduct(product)}
                    >
                      View
                    </button>
                    {user?.isAdmin && (
                      <>
                        <button
                          className="btn btn-outline-warning btn-sm"
                          onClick={() => setEditProduct(product)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(product._id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View Product Modal */}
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
                      src={`http://localhost:5000/${img}`}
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
            <Button variant="secondary" onClick={() => setSelectedProduct(null)}>
              Close
            </Button>
            <Button variant="success">Add to Cart</Button>
          </Modal.Footer>
        </Modal>
      )}

      {/* Edit Product Modal */}
      {editProduct && (
        <Modal
          show={true}
          onHide={() => setEditProduct(null)}
          centered
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>Edit Product</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Type</Form.Label>
                <Form.Control
                  type="text"
                  value={editProduct.type}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, type: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={editProduct.description}
                  onChange={(e) =>
                    setEditProduct({
                      ...editProduct,
                      description: e.target.value,
                    })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Price (KSh)</Form.Label>
                <Form.Control
                  type="number"
                  value={editProduct.price}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, price: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Stock</Form.Label>
                <Form.Control
                  type="number"
                  value={editProduct.stock}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, stock: e.target.value })
                  }
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setEditProduct(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleEditSave}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
}
