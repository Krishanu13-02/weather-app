const weatherService = new WeatherService(CONFIG.API_KEY);
const ui = new WeatherUI();

const searchBtn = document.getElementById("searchBtn");
const unitToggle = document.getElementById("unitToggle");

searchBtn.addEventListener("click", getWeather);

unitToggle.addEventListener("click", ()=>{

ui.toggleUnit();

const city = Storage.getCity();

if(city){
getWeather(city);
}

});

async function getWeather(){

const cityInput = document.getElementById("searchInput");
const city = cityInput.value;

if(!city) return;

try{

Storage.saveCity(city);

const current = await weatherService.getCurrentWeather(city);
const forecast = await weatherService.getForecast(city);

ui.displayCurrentWeather(current);
ui.displayForecast(forecast);

}
catch(error){
ui.showError(error.message);
}

}

window.onload = ()=>{
const savedCity = Storage.getCity();
if(savedCity){
document.getElementById("searchInput").value = savedCity;
getWeather();
}
}