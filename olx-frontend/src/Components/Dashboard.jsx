import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CreateProduct from "./CreateProduct.jsx";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [showCreateProduct, setShowCreateProduct] = useState(false);

  const token = localStorage.getItem("token");

  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:8000/user/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async (cat = "") => {
    try {
      const res = await axios.get(`http://localhost:8000/olx/ads?category=${cat}`);
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchProducts();
  }, []);

  const handleSearch = () => fetchProducts(category);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/olx/ads/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleBuy = async (id) => {
    try {
      await axios.post(`http://localhost:8000/olx/ads/${id}/buy`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-container">
      <header>
        <h2>Products Marketplace</h2>
        <button onClick={() => navigate("/")}>Logout</button>
      </header>

      <div className="search-bar">
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Search category..."
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div style={{ margin: "20px 0" }}>
        <button onClick={() => setShowCreateProduct(!showCreateProduct)}>
          {showCreateProduct ? "Close" : "Sell a Product"}
        </button>
      </div>

      {showCreateProduct && <CreateProduct onCreate={() => fetchProducts()} />}

      <div className="products-list">
        {products.length === 0 ? (
          <p>No products found</p>
        ) : (
          products.map((p) => (
            <div key={p._id} className="product-card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p>₹{p.price}</p>
              <p>{p.category}</p>
              <p>{p.location}</p>
              {p.images.length > 0 && <img src={p.images[0].url} alt={p.title} />}
              {user && p.seller._id === user._id ? (
                <button onClick={() => handleDelete(p._id)}>Delete</button>
              ) : (
                p.status === "active" && <button onClick={() => handleBuy(p._id)}>Buy</button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
