
import { useState } from "react";

import Header from "./components/Header";
import PredictionForm from "./components/PredictionForm";
import PredictionResult from "./components/PredictionResult";
import StockChart from "./components/StockChart";

import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePrediction = async (formData) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed.");
      }

      setResult(data);

    } catch (err) {
      setError(err.message || "Unable to connect to the prediction server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="main-container">

        <div className="welcome-section">
          <h2>Stock Price Prediction</h2>
          <p>
            Analyze historical stock data and predict the next month's
            closing price using Machine Learning.
          </p>
        </div>

        <div className="main-grid">
          <PredictionForm
            onPredict={handlePrediction}
            loading={loading}
          />

          <PredictionResult result={result} />
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <StockChart />

        <footer className="footer">
          <p>
            YES Bank Stock Prediction | Built using Machine Learning
          </p>
        </footer>

      </main>
    </div>
  );
}

export default App;
