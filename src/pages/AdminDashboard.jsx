import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [newProduct, setNewProduct] = useState({
    type: "",
    description: "",
    price: "",
    stock: "",
    images: [],
  });

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle image uploads
  const handleFileChange = (e) => {
    setNewProduct({ ...newProduct, images: e.target.files });
  };

  // Add new product
  const handleAddProduct = async () => {
    if (!newProduct.type || !newProduct.price || !newProduct.description) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("type", newProduct.type);
      formData.append("description", newProduct.description);
      formData.append("price", newProduct.price);
      formData.append("stock", newProduct.stock);

      for (let i = 0; i < newProduct.images.length; i++) {
        formData.append("images", newProduct.images[i]);
      }

      await axios.post("http://localhost:5000/api/products", formData, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setNewProduct({ type: "", description: "", price: "", stock: "", images: [] });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setEditingProduct(product);
    setNewProduct({
      type: product.type,
      description: product.description,
      price: product.price,
      stock: product.stock,
      images: [],
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Update product
  const handleUpdateProduct = async () => {
    if (!editingProduct) return;

    try {
      const formData = new FormData();
      formData.append("type", newProduct.type);
      formData.append("description", newProduct.description);
      formData.append("price", newProduct.price);
      formData.append("stock", newProduct.stock);

      for (let i = 0; i < newProduct.images.length; i++) {
        formData.append("images", newProduct.images[i]);
      }

      await axios.put(
        `http://localhost:5000/api/products/${editingProduct.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setEditingProduct(null);
      setNewProduct({ type: "", description: "", price: "", stock: "", images: [] });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  return (
    <div className="container py-4">
      {/* 🍔 Menu Button */}
      <div className="d-flex justify-content-end mb-3 position-relative">
        <button
          className="btn btn-outline-dark"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰ Menu
        </button>

        {menuOpen && (
          <div
            className="position-absolute end-0 mt-2 p-2 border rounded bg-white shadow-sm"
            style={{ zIndex: 10 }}
          >
            <Link
              to="/admin"
              className="dropdown-item text-dark fw-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Admin Dashboard
            </Link>
            <Link
              to="/products"
              className="dropdown-item text-dark fw-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>
            <button
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
              className="dropdown-item text-danger fw-semibold border-0 bg-transparent"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      <h2 className="text-center mb-4 fw-bold text-primary">Admin Dashboard</h2>

      {/* Add/Edit Product Section */}
      <div className="card p-3 mb-4 shadow-sm border-0">
        <h5>{editingProduct ? "Edit Product" : "Add New Product"}</h5>
        <div className="row g-2">
          <div className="col-md-3">
            <select
              className="form-select"
              value={newProduct.type}
              onChange={(e) =>
                setNewProduct({ ...newProduct, type: e.target.value })
              }
            >
              <option value="">Select Product Type</option>
              <option>Heavy Duvet</option>
              <option>Light Duvet</option>
              <option>Woolen Duvet</option>
              <option>Mattress Cover</option>
              <option>Bedsheet</option>
            </select>
          </div>

          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Description (size, weight, color)"
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({ ...newProduct, description: e.target.value })
              }
            />
          </div>

          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Price (KSh)"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />
          </div>

          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Stock"
              value={newProduct.stock}
              onChange={(e) =>
                setNewProduct({ ...newProduct, stock: e.target.value })
              }
            />
          </div>

          <div className="col-md-2">
            <input
              type="file"
              className="form-control"
              multiple
              onChange={handleFileChange}
              accept="image/*"
            />
          </div>
        </div>

        <button
          onClick={editingProduct ? handleUpdateProduct : handleAddProduct}
          className={`btn ${editingProduct ? "btn-primary" : "btn-success"} mt-3`}
        >
          {editingProduct ? "Update Product" : "Add Product"}
        </button>
      </div>

      {/* Inventory Table */}
      <h5>Current Inventory</h5>
      <div className="table-responsive">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th>Price (KSh)</th>
              <th>Stock</th>
              <th>Main Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.type}</td>
                <td>{p.description}</td>
                <td>KSh {p.price.toLocaleString()}</td>
                <td>{p.stock}</td>
                <td>
                  {p.images && p.images[0] && (
                    <img
                      src={`http://localhost:5000/uploads/${p.images[0]}`}
                      alt={p.type}
                      width="60"
                      height="60"
                      className="rounded"
                    />
                  )}
                </td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      className="btn btn-sm btn-info"
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Style for dropdown hover effect */}
      <style>
        {`
          .dropdown-item:hover {
            background-color: #ffe4ec;
          }
        `}
      </style>
    </div>
  );
}
