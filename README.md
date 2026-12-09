# YES Bank Stock Price Prediction

A Machine Learning-based web application that predicts the **next month's closing stock price of YES Bank** using historical stock market data and a trained regression model.

The application combines a React frontend with a Python Flask backend to provide a simple and interactive stock price prediction experience.

## Project Overview

The objective of this project is to analyze historical YES Bank stock prices and predict future closing prices using Machine Learning regression techniques.

Users can enter the current month's stock information, and the application uses the previously trained ML model to estimate the next month's closing price.

## Features

- Next-month stock closing price prediction.
- Integration with a saved Machine Learning model.
- Historical stock price visualization.
- Simple and responsive user interface.
- Real-time communication between React and Flask.
- Input validation and prediction error handling.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Icons | Lucide React |
| Charts | Recharts |
| Backend | Python, Flask |
| Machine Learning | Scikit-learn, XGBoost |
| Model Loading | Joblib |
| Data Processing | Pandas, NumPy |

## Project Structure

```text
YesBank_Project/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── PredictionForm.jsx
│   │   │   ├── PredictionResult.jsx
│   │   │   └── StockChart.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── .env
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── venv/
│
├── Dataset_YesBank_StockPrices.csv
├── yes_bank_stock_model.pkl
├── model_comparison.csv
├── stock_predictions.csv
├── Yes_Bank.ipynb
└── README.md
```

## Quick Start Guide

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YesBank_Project
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask backend:

```bash
python app.py
```

The backend will run at:

```text
http://127.0.0.1:5000
```

### 3. Set Up the Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:5000
```

Start the React development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## How the Prediction System Works

1. The user enters the current month's Open, High, Low and Close prices.
2. The user selects the corresponding stock data month.
3. The React frontend sends the input to the Flask API.
4. The backend combines the input with historical stock data.
5. It prepares the required numerical features.
6. The saved trained ML model generates the next month's closing price.
7. The predicted value is returned and displayed on the website.

## Machine Learning Features

The trained model uses 14 numerical features:

- Open
- High
- Low
- Close
- Year
- Month
- Close Lag 1
- Close Lag 2
- Close Lag 3
- Close Lag 6
- Close Lag 12
- Rolling Mean 3
- Rolling Mean 6
- Monthly Return

The target variable is the next month's closing price.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks backend availability |
| GET | `/api/history` | Retrieves historical stock prices |
| POST | `/api/predict` | Generates the next-month closing price prediction |

### Prediction Request Example

```json
{
  "open": 15.50,
  "high": 15.80,
  "low": 15.10,
  "close": 15.40,
  "date": "2020-12-01"
}
```

### Prediction Response Example

```json
{
  "predicted_price": 15.65,
  "model": "Saved YES Bank ML Model",
  "prediction_month": "January 2021"
}
```

*The values above are illustrative examples, not actual model results.*

## Important Notes

- The application uses the saved `.pkl` model for predictions. It does not train a new model for every request.
- The model must receive the same 14 features, in the same order, and with compatible preprocessing as used during training.
- The historical dataset currently covers July 2005 to November 2020.
- Predictions based on this historical dataset should not be interpreted as current stock market forecasts.
- To predict current stock prices, update the dataset and retrain the model.
- The trained model and dataset files must be available to the backend when deploying the application.

## Future Improvements

- Integrate updated YES Bank stock market data.
- Improve prediction performance through model optimization.
- Add additional historical analysis and model evaluation metrics.
- Deploy the application for public access.

## Author

**S. Anand**

Machine Learning | Python | React | Full Stack Development

---

*Developed as a Machine Learning project focused on stock price prediction using historical YES Bank stock market data.*
