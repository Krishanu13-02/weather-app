class WeatherUI {

constructor(){
this.currentWeather = document.getElementById("currentWeather");
this.forecast = document.getElementById("forecast");
this.unit = "celsius";
}

displayCurrentWeather(data){

let temp = data.main.temp;

if(this.unit === "fahrenheit"){
temp = (temp * 9/5) + 32;
}

this.currentWeather.innerHTML = `
<div class="card">
<h2>${data.name}, ${data.sys.country}</h2>
<p>🌡 Temperature: ${Math.round(temp)}°</p>
<p>☁ Condition: ${data.weather[0].description}</p>
<p>💧 Humidity: ${data.main.humidity}%</p>
<p>💨 Wind: ${data.wind.speed} m/s</p>
</div>
`;
}

displayForecast(data){

let html = `<div class="forecast-container">`;

const days = data.list.filter(item => item.dt_txt.includes("12:00:00"));

days.slice(0,5).forEach(day=>{

let temp = day.main.temp;

if(this.unit === "fahrenheit"){
temp = (temp * 9/5) + 32;
}

const date = new Date(day.dt * 1000)
.toLocaleDateString("en-US",{weekday:"short"});

html += `
<div class="forecast-card">
<h3>${date}</h3>
<p>${Math.round(temp)}°</p>
<p>${day.weather[0].description}</p>
</div>
`;

});

html += `</div>`;

this.forecast.innerHTML = html;

}

showError(message){
this.currentWeather.innerHTML = `<p class="error">${message}</p>`;
}

toggleUnit(){
this.unit = this.unit === "celsius" ? "fahrenheit" : "celsius";
}

}