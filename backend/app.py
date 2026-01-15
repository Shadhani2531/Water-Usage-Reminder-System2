from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Directory to store CSV files
DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
os.makedirs(DATA_DIR, exist_ok=True)

FARMERS_FILE = os.path.join(DATA_DIR, "farmers.csv")

# Ensure farmers.csv exists with proper headers
if not os.path.exists(FARMERS_FILE):
    pd.DataFrame(columns=[
        "id", "name", "mobile", "state", "district",
        "village", "crop", "waterSource", "growthStage", "registeredAt"
    ]).to_csv(FARMERS_FILE, index=False)

def read_csv(filename):
    """Helper to read CSV and return as JSON"""
    path = os.path.join(DATA_DIR, filename)
    if os.path.exists(path):
        df = pd.read_csv(path)
        return df.to_dict(orient="records")
    return []

@app.route("/")
def home():
    return jsonify({"msg": "KrishiFlow Flask API running 🚀"})

# GET all farmers
@app.route("/farmers", methods=["GET"])
def get_farmers():
    return jsonify(read_csv("farmers.csv"))

# POST new farmer registration
@app.route("/farmers", methods=["POST"])
def add_farmer():
    try:
        data = request.get_json()
        df = pd.read_csv(FARMERS_FILE)

        # Ensure required columns exist
        required_cols = [
            "id", "name", "mobile", "state", "district",
            "village", "crop", "waterSource", "growthStage", "registeredAt"
        ]
        for col in required_cols:
            if col not in df.columns:
                df[col] = None

        new_id = len(df) + 1
        record = {
            "id": new_id,
            "name": data.get("name", ""),
            "mobile": str(data.get("mobile", "")),  # keep as string
            "state": data.get("state", ""),
            "district": data.get("district", ""),
            "village": data.get("village", ""),
            "crop": data.get("crop", ""),
            "waterSource": data.get("waterSource", ""),
            "growthStage": data.get("growthStage", ""),
            "registeredAt": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }

        df = pd.concat([df, pd.DataFrame([record])], ignore_index=True)
        df.to_csv(FARMERS_FILE, index=False)

        return jsonify({"msg": "Farmer registered successfully ✅", "farmer": record}), 201

    except Exception as e:
        print("❌ Error adding farmer:", e)  # log in terminal
        return jsonify({"error": str(e)}), 500

# Extra routes
@app.route("/weather", methods=["GET"])
def weather():
    return jsonify(read_csv("weather.csv"))

@app.route("/sms", methods=["GET"])
def sms():
    return jsonify(read_csv("sms_logs.csv"))

@app.route("/alerts", methods=["GET"])
def alerts():
    return jsonify(read_csv("alerts.csv"))

@app.route("/water_usage", methods=["GET"])
def water_usage():
    return jsonify(read_csv("water_usage.csv"))

if __name__ == "__main__":
    app.run(debug=True, port=5000)
