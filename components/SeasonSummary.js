import axios from "axios";
import { useState } from "react";

export default function SeasonSummary() {
  const [season, setSeason] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!season) {
      alert("Please select a season");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(
        `https://fashionshopbackend.onrender.com/season-summary/${season}`
      );
      setData(res.data[0]);
    } catch (err) {
      alert("No data found or server error");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Season Analytics</h3>

      <div className="form-grid">
        <select value={season} onChange={e => setSeason(e.target.value)}>
          <option value="">Select Season</option>
          <option value="Summer">Summer</option>
          <option value="Winter">Winter</option>
          <option value="Spring">Spring</option>
          <option value="Autumn">Autumn</option>
        </select>
      </div>

      <div className="form-actions">
        <button onClick={fetchData}>
          {loading ? "Fetching..." : "Fetch Analytics"}
        </button>
      </div>

      {data && (
        <div className="stats">
          <div className="stat">
            <h4>Total Units Sold</h4>
            <p>{data.totalUnitsSold}</p>
          </div>

          <div className="stat">
            <h4>Total Returns</h4>
            <p>{data.totalReturns}</p>
          </div>

          <div className="stat">
            <h4>Total Revenue</h4>
            <p>${data.totalRevenue.toFixed(2)}</p>
          </div>
        </div>
      )}

      {!data && !loading && (
        <small>Select a season to view analytics</small>
      )}
    </div>
  );
}
