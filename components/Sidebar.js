import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">FashionShop</h2>

     
      <p className="section">GENERAL</p>
      <NavLink to="/" end className="nav">
        Dashboard
      </NavLink>

   
      <p className="section">PRODUCT MANAGEMENT</p>
      <NavLink to="/addproduct" className="nav">
        Add Product
      </NavLink>
      <NavLink to="/update" className="nav">
        Update Product
      </NavLink>
      <NavLink to="/delete" className="nav">
        Delete Product
      </NavLink>

    
      <p className="section">ANALYTICS</p>
      <NavLink to="/summary" className="nav">
        Season Analytics
      </NavLink>
      <NavLink to="/units" className="nav">
        Units Filter
      </NavLink>
      <NavLink to="/rating" className="nav">
        Rating Filter
      </NavLink>
    </div>
  );
}
