
import { TrendingUp, Activity } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <TrendingUp size={24} />
        </div>

        <div>
          <h1>YES Bank Predictor</h1>
          <p>Stock Closing Price Prediction</p>
        </div>
      </div>

      <div className="status">
        <Activity size={16} />
        <span>ML Model Connected</span>
      </div>
    </header>
  );
}

export default Header;
