from flask import Flask, render_template, request, jsonify
import pickle
import numpy as np
from pathlib import Path

app = Flask(__name__)

# Load our trained ML model
MODEL_PATH = Path(__file__).parent / "model" / "iris_model.pkl"

with open(MODEL_PATH, "rb") as file:
    model = pickle.load(file)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        features = [
            float(data["sepal_length"]),
            float(data["sepal_width"]),
            float(data["petal_length"]),
            float(data["petal_width"])
        ]

        if not all(np.isfinite(features)):
            return jsonify({"error": "Please enter valid measurements."}), 400

        if any(value <= 0 for value in features):
            return jsonify({"error": "Measurements must be greater than zero."}), 400

        # Prepare input in the same feature order used during training
        input_data = np.array([features])

        # Predict the species
        prediction = model.predict(input_data)[0]

        # Get KNN neighbor-vote proportions
        probabilities = model.predict_proba(input_data)[0]
        match_score = round(float(max(probabilities)) * 100, 1)

        species_names = {
            "Iris-setosa": "Iris Setosa",
            "Iris-versicolor": "Iris Versicolor",
            "Iris-virginica": "Iris Virginica"
        }

        result = species_names.get(str(prediction), str(prediction))

        return jsonify({
            "species": result,
            "match_score": match_score
        })

    except (ValueError, TypeError, KeyError):
        return jsonify({"error": "Please provide all four valid measurements."}), 400

    except Exception:
        app.logger.exception("Prediction failed")
        return jsonify({"error": "Something went wrong. Please try again."}), 500


if __name__ == "__main__":
    app.run(debug=True)
