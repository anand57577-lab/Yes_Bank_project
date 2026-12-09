
import { useState } from "react";
import { TrendingUp } from "lucide-react";

function PredictionForm({ onPredict, loading }) {
  const [formData, setFormData] = useState({
    open: "",
    high: "",
    low: "",
    close: "",
    date: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(formData).some(value => value === "")) {
      alert("Please fill in all fields.");
      return;
    }

    onPredict({
      open: Number(formData.open),
      high: Number(formData.high),
      low: Number(formData.low),
      close: Number(formData.close),
      date: formData.date
    });
  };

  return (
    <section className="card prediction-card">
      <div className="section-heading">
        <div>
          <h2>Predict Stock Price</h2>
          <p>Enter the latest monthly stock information.</p>
        </div>
        <TrendingUp className="heading-icon" size={23} />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="form-group">
            <label>Open Price (₹)</label>
            <input
              type="number"
              name="open"
              step="any"
              min="0"
              placeholder="Enter opening price"
              value={formData.open}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>High Price (₹)</label>
            <input
              type="number"
              name="high"
              step="any"
              min="0"
              placeholder="Enter highest price"
              value={formData.high}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Low Price (₹)</label>
            <input
              type="number"
              name="low"
              step="any"
              min="0"
              placeholder="Enter lowest price"
              value={formData.low}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Close Price (₹)</label>
            <input
              type="number"
              name="close"
              step="any"
              min="0"
              placeholder="Enter closing price"
              value={formData.close}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Stock Data Month</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <small>
              Select the first day of the month represented by these prices.
            </small>
          </div>

        </div>

        <button
          type="submit"
          className="predict-button"
          disabled={loading}
        >
          {loading ? "Predicting..." : "Predict Closing Price"}
        </button>
      </form>

      <p className="form-note">
        Prediction is generated using your saved Machine Learning model.
      </p>
    </section>
  );
}

export default PredictionForm;
