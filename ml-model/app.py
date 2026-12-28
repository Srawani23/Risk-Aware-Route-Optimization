import pandas as pd
from flask import Flask, request, jsonify
import pickle
from flask_cors import CORS   # ✅ IMPORTANT

app = Flask(__name__)
CORS(app)   # ✅ allow Angular (port 4200) to call Flask

model = pickle.load(open('model.pkl', 'rb'))

def get_advice(risk, time):
    if risk == 0:
        if time == 1:
            return "Safe, but avoid empty streets at night."
        return "Safe to travel. Stay aware of surroundings."
    
    elif risk == 1:
        if time == 1:
            return "Moderate risk at night. Avoid traveling alone."
        return "Stay alert. Avoid isolated areas."
    
    else:
        return "High risk area. Avoid travel if possible."

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    time = int(data['time'])
    crime_type = int(data['crime_type'])   # ✅ added

    features = pd.DataFrame([{
    'latitude': float(data['latitude']),
    'longitude': float(data['longitude']),
    'crime_type': crime_type,
    'time': time
}])
    proba = model.predict_proba(features)[0]
    prediction = int(proba.argmax())
    confidence = round(max(proba) * 100, 2)

    # Optional rule
    if prediction == 0 and time == 1:
        prediction = 1

    advice = get_advice(prediction, time)

    return jsonify({
        'risk': int(prediction),
        'advice': advice,
        'confidence': confidence 
    })
if __name__ == '__main__':
    app.run(debug=True, port=5000)