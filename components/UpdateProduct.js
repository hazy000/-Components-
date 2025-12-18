import axios from "axios";
import { useState } from "react";

export default function UpdateProduct() {
  const [name, setName] = useState("");
  const [revenue, setRevenue] = useState("");
  const [loading, setLoading] = useState(false);

  const update = async () => {
    if (!name.trim() || !revenue) {
      alert("Please enter product name and new revenue");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`https://fashionshopbackend.onrender.com/update/${name}`, {
        Revenue: Number(revenue)
      });
      alert("Product updated successfully");
      setName("");
      setRevenue("");
    } catch (err) {
      alert("Product not found or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Update Product</h3>

      <div className="form-grid">
        <input
          value={name}
          placeholder="Enter Product Name"
          onChange={e => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="New Revenue"
          value={revenue}
          onChange={e => setRevenue(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button onClick={update} disabled={loading}>
          {loading ? "Updating..." : "Update Product"}
        </button>
      </div>
    </div>
  );
}
