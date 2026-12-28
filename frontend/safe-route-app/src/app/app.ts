import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

declare let L: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  location: string = '';
  result: string = '';
  advice: string = ''; 
  map: any;
  time: number = 0;
  loading: boolean = false;
  marker: any;
  confidence: number = 0;
  safeMarkers: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.map = L.map('map').setView([19.0760, 72.8777], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    (window as any).findSafeSpots = () => this.findSafeSpots();
  }

  checkRisk() {
    this.loading = true;
    const geoUrl =
`https://nominatim.openstreetmap.org/search?format=json&q=${this.location}, Maharashtra, India&limit=1`;

    this.http.get(geoUrl).subscribe((geoData: any) => {

      if (geoData.length === 0) {
        this.result = "Location not found ❌";
        this.loading = false;
        return;
      }

      const lat = parseFloat(geoData[0].lat);
      const lng = parseFloat(geoData[0].lon);

      const data = {
        latitude: lat,
        longitude: lng,
        time: this.time
      };

      this.http.post('http://localhost:3000/get-risk', data)
  .subscribe((res: any) => {

    const risk = res.risk;

    this.advice = res.advice;
    this.confidence = res.confidence || 0;

    if (risk === 0) this.result = "Safe 🟢";
    else if (risk === 1) this.result = "Moderate 🟡";
    else this.result = "Danger 🔴";

    this.map.setView([lat, lng], 14);

    let color = risk === 2 ? 'red' : risk === 1 ? 'orange' : 'green';
// 🔥 FORCE REMOVE + RESET
if (this.marker) {
  this.map.removeLayer(this.marker);
  this.marker = null;   // ✅ IMPORTANT
}

// 🔥 SMALL DELAY (forces re-render)
setTimeout(() => {
  this.marker = L.circleMarker([lat, lng], {
    color: color,
    radius: 10
  })
  .addTo(this.map)
 this.marker.bindPopup(`
  <b>${this.result}</b><br/>
  <button onclick="window.findSafeSpots()">Find safer nearby</button>
`).openPopup();
 
}, 50);
  
this.loading = false;

  }, error => {
    this.result = "Error fetching risk ❌";
    this.loading = false;
  });
    });
  }

  findSafeSpots() {
  if (!this.marker) return;

  const lat = this.marker.getLatLng().lat;
  const lng = this.marker.getLatLng().lng;

  const nearbyPoints = [
    [lat + 0.01, lng],
    [lat - 0.01, lng],
    [lat, lng + 0.01],
    [lat, lng - 0.01],
    [lat + 0.005, lng + 0.005]
  ];

  nearbyPoints.forEach(point => {
    const data = {
      latitude: point[0],
      longitude: point[1],
      time: this.time
    };

    this.http.post('http://localhost:3000/get-risk', data)
      .subscribe((res: any) => {

        if (res.risk !== 2) { // avoid danger
          let color = res.risk === 1 ? 'orange' : 'green';

          L.circleMarker(point, {
            color: color,
            radius: 8
          })
          .addTo(this.map)
          .bindPopup(`Safer Option: ${res.risk === 0 ? 'Safe' : 'Moderate'}`);
        }

      });
  });
}
}