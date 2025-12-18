import axios from "axios";
import { useEffect, useState } from "react";

export default function DashboardStats() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await axios.get("https://fashionshopbackend.onrender.com/items");
        setItems(res.data);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="card">
        <h3>Dashboard</h3>
        <p>Loading data…</p>
      </div>
    );
  }

  const totalProducts = items.length;

  const totalRevenue = items.reduce(
    (sum, p) => sum + (p["Revenue"] || 0),
    0
  );

  const avgRating =
    totalProducts > 0
      ? (
          items.reduce(
            (sum, p) => sum + (p["Customer Rating"] || 0),
            0
          ) / totalProducts
        ).toFixed(1)
      : 0;

  const seasons = ["Summer", "Winter", "Autumn", "Spring"];

  const seasonStats = seasons.map(season => {
    const seasonItems = items.filter(
      p => p["Season"] === season
    );

    const revenue = seasonItems.reduce(
      (sum, p) => sum + (p["Revenue"] || 0),
      0
    );

    const rating =
      seasonItems.length > 0
        ? (
            seasonItems.reduce(
              (sum, p) => sum + (p["Customer Rating"] || 0),
              0
            ) / seasonItems.length
          ).toFixed(1)
        : "0";

    return {
      season,
      revenue: revenue.toFixed(2),
      rating,
      count: seasonItems.length
    };
  });

  const latestItems = [...items]
    .slice(-9)
    .reverse();

  return (
    <>
      <div className="stats">
        <div className="stat">
          <h4>Total Products</h4>
          <p>{totalProducts}</p>
        </div>

        <div className="stat">
          <h4>Total Revenue</h4>
          <p>${totalRevenue.toFixed(2)}</p>
        </div>

        <div className="stat">
          <h4>Avg Rating</h4>
          <p>{avgRating}</p>
        </div>
      </div>

      <div className="stats">
        {seasonStats.map(s => (
          <div className="stat" key={s.season}>
            <h4>{s.season}</h4>
            <p>${s.revenue}</p>
            <small>
              Avg Rating: {s.rating}
              <br />
              Products: {s.count}
            </small>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Latest Products</h3>

        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Season</th>
                <th>Revenue</th>
                <th>Rating</th>
              </tr>
            </thead>

            <tbody>
              {latestItems.map(item => (
                <tr key={item._id}>
                  <td>{item["Product Name"]}</td>
                  <td>{item["Season"]}</td>
                  <td>${item["Revenue"]}</td>
                  <td>{item["Customer Rating"]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
