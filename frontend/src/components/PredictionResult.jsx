
import { TrendingUp, Brain } from "lucide-react";

function PredictionResult({ result }) {
  return (
    <section className="card result-card">
      <div className="section-heading">
        <div>
          <h2>Prediction Result</h2>
          <p>Output from your trained ML model.</p>
        </div>
        <Brain className="heading-icon" size={23} />
      </div>

      {!result ? (
        <div className="empty-result">
          <TrendingUp size={32} />
          <h3>No prediction yet</h3>
          <p>Enter stock details and click Predict to see the result.</p>
        </div>
      ) : (
        <div className="result-content">
          <p className="result-label">Predicted Closing Price</p>

          <h3 className="predicted-price">
            ₹{Number(result.predicted_price).toFixed(2)}
          </h3>

          <div className="result-details">
            <div>
              <span>Selected Model</span>
              <strong>{result.model}</strong>
            </div>

            <div>
              <span>Forecast Month</span>
              <strong>{result.prediction_month}</strong>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default PredictionResult;
