# 🌸 IrisIQ – Intelligent Iris Flower Classification

**IrisIQ** is a machine learning-based web application that predicts the species of an Iris flower using four flower measurements. It combines a trained K-Nearest Neighbors (KNN) classification model with a simple and interactive web interface.

## ✨ Features

- Predicts three Iris flower species.
- Accepts four flower measurements as input.
- Uses a trained K-Nearest Neighbors (KNN) model.
- Displays the predicted species and match score.
- Provides a clean and user-friendly interface.
- Built with Flask for backend integration.

## 🌼 Iris Species

The application classifies flowers into three species:

- Iris Setosa
- Iris Versicolor
- Iris Virginica

## 📊 Input Features

The model uses the following four measurements:

| Feature | Description |
|---|---|
| Sepal Length | Length of the sepal in cm |
| Sepal Width | Width of the sepal in cm |
| Petal Length | Length of the petal in cm |
| Petal Width | Width of the petal in cm |

## 🛠️ Technologies Used

- **Python** – Machine learning and backend development
- **Scikit-learn** – Model training and prediction
- **NumPy** – Numerical operations
- **Flask** – Web application framework
- **HTML** – Web page structure
- **CSS** – Styling and layout
- **JavaScript** – Frontend interactions

## 🧠 Machine Learning Model

IrisIQ uses the **K-Nearest Neighbors (KNN)** algorithm with 5 neighbors to classify Iris flowers.

The model was trained using the four input measurements and saved as a serialized model file for use in the Flask application.

## 📁 Project Structure

```text
Iris_Flower_Classification/
│
├── model/
│   └── iris_model.pkl
│
├── static/
│   ├── script.js
│   ├── style.css
│   ├── setosa.jpg
│   ├── versicolor.jpg
│   └── virginica.jpg
│
├── templates/
│   └── index.html
│
├── app.py
├── iris.csv
├── requirements.txt
├── test_model.py
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd Iris-Flower-Classification
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Flask application

```bash
python app.py
```

### 5. Open in your browser

Visit:

```text
http://127.0.0.1:5000/
```

## 🔮 Future Improvements

- Improve prediction performance through further experimentation.
- Enhance the user interface.
- Add additional model evaluation and visualization features.
- Improve deployment and accessibility.

## 👨‍💻 Project

Developed as a beginner-friendly Machine Learning project to explore model training, prediction, and web application integration.

**IrisIQ – Turning flower measurements into intelligent predictions.**