
const form = document.getElementById("prediction-form");

const predictBtn = document.getElementById("predict-btn");
const emptyState = document.getElementById("empty-state");
const predictionResult = document.getElementById("prediction-result");
const errorMessage = document.getElementById("error-message");
const flowerImage = document.getElementById("flower-image");

const flowerImages = {
    "Iris-setosa": "../static/setosa.jpg",
    "Iris-versicolor": "../static/versicolor.jpg",
    "Iris-virginica": "../static/virginica.jpg"
};

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const input = {
        sepal_length: Number(document.getElementById("sepal_length").value),
        sepal_width: Number(document.getElementById("sepal_width").value),
        petal_length: Number(document.getElementById("petal_length").value),
        petal_width: Number(document.getElementById("petal_width").value)
    };

    if (Object.values(input).some(value => !Number.isFinite(value) || value <= 0)) {
        showError("Please enter four valid positive measurements.");
        return;
    }

    predictBtn.disabled = true;
    predictBtn.textContent = "Analyzing...";

    errorMessage.hidden = true;
    predictionResult.hidden = true;
    emptyState.hidden = false;

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(input)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Prediction failed.");
        }

        const species = data.species;

        document.getElementById("species-name").textContent = species;
        document.getElementById("match-score").textContent =
            data.match_score + "%";

        document.getElementById("progress-bar").style.width =
            data.match_score + "%";

        const imagePath = flowerImages[species];

        if (imagePath) {
            flowerImage.src = imagePath;
            flowerImage.alt = species.replace("Iris-", "Iris ") + " flower";
            flowerImage.hidden = false;
        } else {
            flowerImage.hidden = true;
        }

        emptyState.hidden = true;
        predictionResult.hidden = false;

    } catch (error) {
        showError(error.message);

    } finally {
        predictBtn.disabled = false;
        predictBtn.innerHTML = 'Predict Species <span>→</span>';
    }
});

function showError(message) {
    predictionResult.hidden = true;
    emptyState.hidden = true;
    errorMessage.textContent = message;
    errorMessage.hidden = false;
}

form.addEventListener("reset", function () {
    predictionResult.hidden = true;
    errorMessage.hidden = true;
    emptyState.hidden = false;

    flowerImage.hidden = true;
    flowerImage.removeAttribute("src");

    document.getElementById("progress-bar").style.width = "0%";
});
