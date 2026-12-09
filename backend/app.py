
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import joblib
from pathlib import Path

app = Flask(__name__)
CORS(app)

# Project paths
BACKEND_DIR = Path(__file__).resolve().parent
ROOT = BACKEND_DIR.parent
print(f"Project root directory: {ROOT}")
MODEL_PATH = ROOT / "yes_bank_stock_model.pkl"
DATA_PATH = ROOT / "Dataset_YesBank_StockPrices.csv"

if not MODEL_PATH.exists():
    MODEL_PATH = BACKEND_DIR / "yes_bank_stock_model.pkl"
if not DATA_PATH.exists():
    DATA_PATH = BACKEND_DIR / "Dataset_YesBank_StockPrices.csv"

# Load saved trained model
model = joblib.load(MODEL_PATH)

# Exact feature order used during training
FEATURES = [
    "Open", "High", "Low", "Close",
    "year", "Month",
    "Close_lag_1", "Close_lag_2",
    "Close_lag_3", "Close_lag_6",
    "Close_lag_12",
    "Rolling_Mean_3", "Rolling_Mean_6",
    "Monthly_Return"
]

# Load historical dataset
history = pd.read_csv(DATA_PATH)

history["Date"] = pd.to_datetime(
    history["Date"], format="%b-%y"
)

history = history.sort_values("Date").reset_index(drop=True)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "YES Bank Stock Prediction API is running"
    })


@app.route("/api/history", methods=["GET"])
def get_history():
    data = history[["Date", "Close"]].copy()

    return jsonify([
        {
            "date": row["Date"].strftime("%b-%Y"),
            "close": float(row["Close"])
        }
        for _, row in data.iterrows()
    ])


@app.route("/api/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({"error": "A valid JSON request body is required"}), 400

        required_fields = ["open", "high", "low", "close", "date"]
        missing_fields = [field for field in required_fields if field not in data]
        if missing_fields:
            return jsonify({
                "error": f"Missing required fields: {', '.join(missing_fields)}"
            }), 400

        # Read user inputs
        try:
            open_price = float(data["open"])
            high_price = float(data["high"])
            low_price = float(data["low"])
            close_price = float(data["close"])
        except (TypeError, ValueError):
            return jsonify({"error": "Prices must be valid numbers"}), 400
        input_date = pd.to_datetime(data["date"], errors="coerce")
        if pd.isna(input_date):
            return jsonify({"error": "Invalid date"}), 400

        input_date = input_date.normalize().to_period("M").to_timestamp()
        if not np.isfinite([
            open_price,
            high_price,
            low_price,
            close_price
        ]).all():
            return jsonify({"error": "Prices must be valid numbers"}), 400

        # Validate prices
        if min(open_price, high_price, low_price, close_price) <= 0:
            return jsonify({"error": "Prices must be greater than zero"}), 400

        if high_price < low_price:
            return jsonify({"error": "High price cannot be lower than Low price"}), 400

        if not (low_price <= open_price <= high_price):
            return jsonify({"error": "Open price must be between Low and High"}), 400

        if not (low_price <= close_price <= high_price):
            return jsonify({"error": "Close price must be between Low and High"}), 400

        # Add current month data to historical data
        new_row = pd.DataFrame([{
            "Date": input_date,
            "Open": open_price,
            "High": high_price,
            "Low": low_price,
            "Close": close_price
        }])

        combined = pd.concat(
            [history, new_row],
            ignore_index=True
        )

        combined = combined.drop_duplicates(
            subset=["Date"], keep="last"
        ).sort_values("Date").reset_index(drop=True)

        # Feature engineering - same logic as training
        combined["year"] = combined["Date"].dt.year
        combined["Month"] = combined["Date"].dt.month

        for lag in [1, 2, 3, 6, 12]:
            combined[f"Close_lag_{lag}"] = (
                combined["Close"].shift(lag)
            )

        combined["Rolling_Mean_3"] = (
            combined["Close"].rolling(3).mean()
        )

        combined["Rolling_Mean_6"] = (
            combined["Close"].rolling(6).mean()
        )

        combined["Monthly_Return"] = (
            combined["Close"].pct_change()
        )

        # Get the row corresponding to the user's input month
        current_row = combined[
            combined["Date"] == input_date
        ]

        if current_row.empty:
            return jsonify({"error": "Could not prepare input data"}), 400

        X = current_row[FEATURES]

        if X.isnull().any().any() or not np.isfinite(X.to_numpy()).all():
            return jsonify({
                "error": "Not enough historical data to calculate all model features."
            }), 400

        # Prediction using the saved trained model
        prediction = model.predict(X)[0]

        next_month = input_date + pd.offsets.MonthBegin(1)

        return jsonify({
            "predicted_price": round(float(prediction), 2),
            "model": "Saved YES Bank ML Model",
            "prediction_month": next_month.strftime("%B %Y")
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
