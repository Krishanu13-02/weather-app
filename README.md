# 🌤️ Weather Dashboard Application

## 📌 Project Overview

This project is a **responsive weather dashboard** that fetches real-time weather data using the **OpenWeatherMap API**.
Users can search for any city and view the **current weather conditions and a 5-day forecast**.

The application demonstrates **frontend integration with REST APIs**, **asynchronous JavaScript**, and **dynamic UI updates**.

---

# 🚀 Features

* 🌍 Search weather by city name
* 🌡 Display **current temperature and weather conditions**
* 📅 **5-day weather forecast**
* 🔁 **Celsius / Fahrenheit unit conversion**
* 📱 **Responsive design for mobile, tablet, and desktop**
* ⚠️ Error handling for invalid cities or API issues
* 💾 Local storage for saving last searched city
* ⏳ Loading states while fetching data

---

# 🛠 Technologies Used

* **HTML5**
* **CSS3**
* **JavaScript (ES6)**
* **Fetch API**
* **OpenWeatherMap API**

---

# 🔌 API Used

OpenWeatherMap API
https://openweathermap.org/api

Example API endpoint:

https://api.openweathermap.org/data/2.5/weather?q=London&units=metric&appid=YOUR_API_KEY

---

# 📁 Project Structure

```
week4-weather-app/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── weatherService.js
│   ├── ui.js
│   ├── storage.js
│   └── config.js
│
├── README.md
├── .env.example
└── .gitignore
```

---

# ⚙️ Setup Instructions

1. Clone the repository
2. Get a free API key from OpenWeatherMap
3. Add your API key in `config.js`

Example:

```javascript
const CONFIG = {
  API_KEY: "YOUR_API_KEY",
  BASE_URL: "https://api.openweathermap.org/data/2.5"
};
```

4. Open `index.html` in a browser

---

# 📊 Example Output

Current Weather:

* Temperature
* Weather condition
* Humidity
* Wind speed
* Pressure

Forecast:

* 5-day weather prediction

---

# 🌐 Deployment

This project can be deployed using:

* **GitHub Pages**
* **Netlify**
* **Vercel**

---

# 👨‍💻 Author

Student Project – Week 4
Frontend Integration & API Project
