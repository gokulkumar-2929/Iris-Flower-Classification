
import pickle
import numpy as np

# Load our trained model
with open("model/iris_model.pkl", "rb") as file:
    model = pickle.load(file)

print("Model loaded successfully!")

# Test flower measurements
sample = np.array([[5.1, 3.5, 1.4, 0.2]])

# Make prediction
prediction = model.predict(sample)

print("Predicted flower:", prediction[0])

# Check prediction scores
probabilities = model.predict_proba(sample)

print("Prediction scores:", probabilities)
