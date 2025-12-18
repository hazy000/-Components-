import axios from "axios";
import { useState } from "react";

export default function AddProduct() {
  const [form, setForm] = useState({
    ProductCategory: "",
    ProductName: "",
    UnitsSold: "",
    Returns: "",
    Revenue: "",
    CustomerRating: "",
    StockLevel: "",
    Season: "",
    TrendScore: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      await axios.post("https://fashionshopbackend.onrender.com/add", {
        ProductCategory: form.ProductCategory,
        ProductName: form.ProductName,
        UnitsSold: Number(form.UnitsSold),
        Returns: Number(form.Returns),
        Revenue: Number(form.Revenue),
        CustomerRating: Number(form.CustomerRating),
        StockLevel: Number(form.StockLevel),
        Season: form.Season,
        TrendScore: Number(form.TrendScore)
      });

      alert("Product added successfully");

      setForm({
        ProductCategory: "",
        ProductName: "",
        UnitsSold: "",
        Returns: "",
        Revenue: "",
        CustomerRating: "",
        StockLevel: "",
        Season: "",
        TrendScore: ""
      });
    } catch (err) {
      alert("Failed to add product");
    }
  };

  return (
    <div className="card">
      <h2>Add New Product</h2>

      
      <div className="form-grid">
     
        <select
          name="ProductCategory"
          value={form.ProductCategory}
          onChange={handleChange}
        >
          <option value="">Select Product Category</option>
          <option>Dresses</option>
          <option>Tops</option>
          <option>Shoes</option>
          <option>Outerwear</option>
          <option>Jeans</option>
          <option>Accessories</option>
          <option>Activewear</option>
        </select>

   
        <input
          name="ProductName"
          placeholder="Product Name"
          value={form.ProductName}
          onChange={handleChange}
        />

      
        <input
          type="number"
          name="UnitsSold"
          placeholder="Units Sold"
          value={form.UnitsSold}
          onChange={handleChange}
        />

      
        <input
          type="number"
          name="Returns"
          placeholder="Returns"
          value={form.Returns}
          onChange={handleChange}
        />

   
        <input
          type="number"
          name="Revenue"
          placeholder="Revenue"
          value={form.Revenue}
          onChange={handleChange}
        />

  
        <input
          type="number"
          step="0.1"
          name="CustomerRating"
          placeholder="Customer Rating (0–5)"
          value={form.CustomerRating}
          onChange={handleChange}
        />

        <input
          type="number"
          name="StockLevel"
          placeholder="Stock Level"
          value={form.StockLevel}
          onChange={handleChange}
        />


        <select
          name="Season"
          value={form.Season}
          onChange={handleChange}
        >
          <option value="">Select Season</option>
          <option>Summer</option>
          <option>Winter</option>
          <option>Autumn</option>
          <option>Spring</option>
        </select>

 
        <input
          type="number"
          step="0.01"
          name="TrendScore"
          placeholder="Trend Score"
          value={form.TrendScore}
          onChange={handleChange}
        />
      </div>

      <button onClick={submit}>Add Product</button>
    </div>
  );
}
