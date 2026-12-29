# Risk-Aware Route Optimization

An intelligent route optimization application that uses Machine Learning to predict location-based safety risks and help users identify safer routes.

## Project Overview

Risk-Aware Route Optimization is a web-based application that combines Machine Learning, backend services, and interactive maps to assess the safety of geographical locations.

The application uses a Random Forest classification model to classify locations into three risk categories: **Safe, Moderate, and Danger**. Users can explore locations through an interactive map and obtain safety predictions based on geographical and crime-related data.

## Key Features

- **Location-Based Risk Prediction:** Predicts the safety level of geographical locations.
- **Machine Learning Integration:** Uses a Random Forest classifier for risk classification.
- **Interactive Map:** Displays geographical locations and their corresponding risk levels.
- **REST API Integration:** Connects the frontend, Node.js backend, and Flask ML service.
- **Risk Visualization:** Helps users understand location-based safety information.
- **Dataset-Driven Predictions:** Uses crime-related geographical data for model training and prediction.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | Angular, TypeScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Machine Learning | Python, Scikit-learn, Random Forest |
| ML API | Flask |
| Mapping | Leaflet |
| Dataset | CSV |
| Communication | REST APIs |

## Machine Learning Model

The project uses a **Random Forest Classifier** to predict the safety category of a location.

The model is trained using crime-related geographical information.

**Risk Categories:**

- Safe (0)
- Moderate (1)
- Danger (2)

The trained model is saved as `model.pkl` and used by the Flask application to generate predictions.

## System Architecture

The application follows a frontend-backend-machine learning architecture.

1. The user interacts with the Angular frontend.
2. The frontend sends location information to the Node.js backend.
3. The backend communicates with the Flask ML API.
4. The ML model processes the input and predicts the location's risk category.
5. The prediction is returned through the backend and displayed on the frontend.

## Project Structure

```text
Risk-Aware-Route-Optimization/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   └── safe-route-app/
│       ├── public/
│       ├── src/
│       ├── angular.json
│       ├── package.json
│       └── ...
│
├── ml-model/
│   ├── app.py
│   ├── train_model.py
│   └── model.pkl
│
├── dataset/
│   └── crime_data.csv
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- Angular CLI
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Srawani23/Risk-Aware-Route-Optimization.git
cd Risk-Aware-Route-Optimization
```

### 2. Start the Machine Learning API

```bash
cd ml-model
pip install flask pandas numpy scikit-learn
python app.py
```

The Flask API runs on port **5000**.

### 3. Start the Node.js Backend

Open another terminal:

```bash
cd backend
npm install
node server.js
```

The backend runs on port **3000**.

### 4. Start the Angular Frontend

Open another terminal:

```bash
cd frontend/safe-route-app
npm install
npm start
```

Open the local URL displayed by Angular in your browser.

## Dataset

The project uses `crime_data.csv`, which contains geographical and crime-related information, including:

- Latitude
- Longitude
- Crime Type
- Time
- Risk Category

The dataset is used for training and supporting location-based risk predictions.

## Future Enhancements

- Integration of real-time crime and location data.
- Improved route optimization using multiple safety factors.
- Integration of additional machine learning algorithms.
- Enhanced map-based risk visualization.
- More comprehensive model evaluation and performance analysis.

## Disclaimer

This project is developed for academic and educational purposes. Risk predictions are based on the available dataset and should not be treated as guaranteed indicators of real-world safety.

## Author

**Srawani Beldar**

MCA – Artificial Intelligence and Machine Learning

[GitHub Profile](https://github.com/Srawani23)
