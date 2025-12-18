import axios from "axios";
import { useState } from "react";

export default function UnitsFilter() {
  const [units, setUnits] = useState("");
  const [season, setSeason] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!units || !season) {
      alert("Please enter units sold and select season");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(
        `https://fashionshopbackend.onrender.com/filter?units=${units}&season=${season}`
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
      <h3>Units Sold Filter</h3>

      <div className="form-grid">
        <input
          type="number"
          placeholder="Units Sold greater than"
          value={units}
          onChange={e => setUnits(e.target.value)}
        />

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
          {loading ? "Fetching..." : "Fetch"}
        </button>
      </div>

      {data.length > 0 && (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Units Sold</th>
                <th>Revenue</th>
                <th>Season</th>
              </tr>
            </thead>
            <tbody>
              {data.map(d => (
                <tr key={d._id}>
                  <td>{d["Product Name"]}</td>
                  <td>{d["Units Sold"]}</td>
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
