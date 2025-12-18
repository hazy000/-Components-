import axios from "axios";
import { useState } from "react";

export default function DeleteProduct() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const del = async () => {
    if (!name.trim()) {
      alert("Please enter a product name");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${name}"?`
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);
      await axios.post(`https://fashionshopbackend.onrender.com/delete/${name}`);
      alert("Product deleted successfully");
      setName("");
    } catch (err) {
      alert("Product not found or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="form-wrapper">
        <h3>Delete Product</h3>

        <div className="form-grid">
          <input
            value={name}
            placeholder="Enter Product Name"
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button className="danger" onClick={del} disabled={loading}>
            {loading ? "Deleting..." : "Delete Product"}
          </button>
        </div>
      </div>
    </div>
  );
}
