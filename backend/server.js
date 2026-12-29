const express = require('express');
const cors = require('cors');
const fs = require('fs');
const csv = require('csv-parser');
const axios = require('axios');

const app = express();
app.use(express.json());
app.use(cors());

let data = [];

fs.createReadStream('../dataset/crime_data.csv')
  .pipe(csv())
  .on('data', (row) => data.push(row))
  .on('end', () => console.log('CSV loaded'));

function findNearest(lat, lng) {
  let closest = null;
  let minDist = Infinity;

  data.forEach(row => {
    const d = Math.sqrt(
      Math.pow(lat - parseFloat(row.latitude), 2) +
      Math.pow(lng - parseFloat(row.longitude), 2)
    );

    if (d < minDist) {
      minDist = d;
      closest = row;
    }
  });

  return closest;
}

function getNearbyPoints(lat, lng, radius = 0.02) {
  return data.filter(row => {
    const d = Math.sqrt(
      Math.pow(lat - parseFloat(row.latitude), 2) +
      Math.pow(lng - parseFloat(row.longitude), 2)
    );
    return d < radius;
  });
}


app.post('/get-risk', async (req, res) => {
  try {
    const { latitude, longitude, time } = req.body;

    const nearest = findNearest(latitude, longitude);

    if (!nearest) {
      return res.json({ risk: 0 });
    }

    const mlInput = {
      latitude: parseFloat(nearest.latitude),
      longitude: parseFloat(nearest.longitude),
      crime_type: parseInt(nearest.crime_type),
      time: time || 0
    };

    
    const response = await axios.post(
      'http://localhost:5000/predict',
      mlInput
    );

    
    const nearbyHeat = getNearbyPoints(latitude, longitude);

    const points = nearbyHeat.map(row => [
      parseFloat(row.latitude),
      parseFloat(row.longitude),
      row.risk == 2 ? 1 : row.risk == 1 ? 0.5 : 0.2
    ]);

    res.json({
      risk: response.data.risk,
      advice: response.data.advice,
      confidence: response.data.confidence,
      heatmap: points
    });

  }catch (error) {
  console.error("========== ERROR ==========");
  console.error(error);
  console.error("Status:", error.response?.status);
  console.error("Data:", error.response?.data);
  console.error("Message:", error.message);
  console.error("===========================");
  res.status(500).json({ error: "Backend failed" });
}
});


app.post('/get-safe-nearby', async (req, res) => {
  try {
    const { latitude, longitude, time } = req.body;

    const nearby = data.map(row => {
      const lat = parseFloat(row.latitude);
      const lng = parseFloat(row.longitude);

      const d = Math.sqrt(
        Math.pow(latitude - lat, 2) +
        Math.pow(longitude - lng, 2)
      );

      return {
        ...row,
        distance: d
      };
    });

    nearby.sort((a, b) => a.distance - b.distance);

    const closest = nearby.slice(0, 20);

    const results = [];

    for (let row of closest) {

      const mlInput = {
        latitude: parseFloat(row.latitude),
        longitude: parseFloat(row.longitude),
        crime_type: parseInt(row.crime_type),
        time: time || 0
      };

      const response = await axios.post(
        'http://localhost:5000/predict',
        mlInput
      );

      results.push({
        lat: mlInput.latitude,
        lng: mlInput.longitude,
        risk: response.data.risk,
        confidence: response.data.confidence
      });
    }
    const sorted = results.sort((a, b) => {
      if (a.risk !== b.risk) return a.risk - b.risk;
      return b.confidence - a.confidence;
    });

    res.json({ points: sorted.slice(0, 5) });

  } catch (error) {
  console.log(error.message);
  res.status(500).json({ error: "Nearby failed" });
}
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});