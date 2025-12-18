import axios from "axios";
import { useState } from "react";

export default function RatingFilter() {
  const [season, setSeason] = useState("");
  const [rating, setRating] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!season || !rating) {
      alert("Please select season and minimum rating");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(
        `https://fashionshopbackend.onrender.com/rating-filter?season=${season}&rating=${rating}`
      );
      setData(res.data);
    } catch (err) {
      alert("No data found or server error");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Rating Filter</h3>

      <div className="form-grid">
        <select value={season} onChange={e => setSeason(e.target.value)}>
          <option value="">Select Season</option>
          <option value="Summer">Summer</option>
          <option value="Winter">Winter</option>
          <option value="Spring">Spring</option>
          <option value="Autumn">Autumn</option>
        </select>

        <input
          type="number"
          step="0.1"
          placeholder="Minimum Rating (0–5)"
          value={rating}
          onChange={e => setRating(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button onClick={fetchData}>
          {loading ? "Fetching..." : "Fetch"}
        </button>
      </div>

      {data.length > 0 && (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Rating</th>
                <th>Revenue</th>
                <th>Season</th>
              </tr>
            </thead>
            <tbody>
              {data.map(d => (
                <tr key={d._id}>
                  <td>{d["Product Name"]}</td>
                  <td>{d["Customer Rating"]}</td>
                  <td>${d["Revenue"].toFixed(2)}</td>
                  <td>{d["Season"]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data.length === 0 && !loading && (
        <small>No products found for selected criteria</small>
      )}
    </div>
  );
}
