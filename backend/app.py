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


# ---------------- FARMERS ---------------- #

@app.route("/farmers", methods=["GET"])
def get_farmers():
    return jsonify(read_csv("farmers.csv"))


@app.route("/farmers", methods=["POST"])
def add_farmer():
    try:
        data = request.get_json()
        df = pd.read_csv(FARMERS_FILE)

        new_id = len(df) + 1
        record = {
            "id": new_id,
            "name": data.get("name", ""),
            "mobile": str(data.get("mobile", "")),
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
        return jsonify({"error": str(e)}), 500


# ---------------- DATA ROUTES ---------------- #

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


# ---------------- NEW: QUANTIFICATION LOGIC ---------------- #

def calculate_irrigation_recommendation(farmer_id):
    farmers = pd.read_csv(os.path.join(DATA_DIR, "farmers.csv"))
    weather = pd.read_csv(os.path.join(DATA_DIR, "weather.csv"))

    farmer = farmers[farmers["id"] == farmer_id]
    if farmer.empty:
        return None

    crop = farmer.iloc[0]["crop"]
    growth_stage = farmer.iloc[0]["growthStage"]

    # Base crop water requirement (mm)
    crop_water_mm = {
        "Cotton": 20,
        "Wheat": 15,
        "Rice": 25,
        "Soybean": 18
    }

    base_mm = crop_water_mm.get(crop, 18)

    # Weather-based adjustment
    avg_temp = weather["temperature"].mean()
    total_rainfall = weather["rainfall"].sum()

    if avg_temp > 35:
        base_mm += 3
    if total_rainfall > 5:
        base_mm -= 5

    # Convert mm to liters per acre (approximate, explainable)
    liters_per_acre = base_mm * 4000

    return {
        "crop": crop,
        "growthStage": growth_stage,
        "recommended_mm": round(base_mm, 2),
        "recommended_liters_per_acre": round(liters_per_acre, 2),
        "reason": "Calculated using crop type and current weather conditions"
    }


@app.route("/recommendation/<int:farmer_id>", methods=["GET"])
def irrigation_recommendation(farmer_id):
    result = calculate_irrigation_recommendation(farmer_id)

    if not result:
        return jsonify({"error": "Farmer not found"}), 404

    return jsonify({
        "farmer_id": farmer_id,
        "recommendation": result
    })


# ---------------- RUN ---------------- #

if __name__ == "__main__":
    app.run(debug=True, port=5000)
