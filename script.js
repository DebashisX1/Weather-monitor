const api = "0529f04998d4c6ca32def61930c16bb8";
const searchbtn = document.getElementById('search');
const cityname = document.getElementById('city');
const weather_result = document.getElementById('weather');
const errormessage = document.getElementById('errormsg');

searchbtn.addEventListener('click', () => {
   let city = cityname.value.trim();
   if (city !== '') {
      getweather(city);
   }
});
cityname.addEventListener('keypress', (e) => {
   if (e.key === 'Enter') {
      searchbtn.click();
   }
});

async function getweather(city) {
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api}`;

   try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === "404") {
         show_error("City not found");
         return;
      }

      show_weather(data);
   } catch (error) {
      show_error("Failed to fetch weather data");
   }
}

function show_weather(details) {
   errormessage.textContent = '';
   weather_result.style.display = "block";

   document.getElementById('city-name').textContent = `${details.name}`;
   document.getElementById('description').textContent = details.weather[0].description;
   document.getElementById('temperature').textContent = 'Temperature: ' + Math.round(details.main.temp) + "°C";
   document.getElementById('humidity').textContent = 'Humidity: ' + details.main.humidity + "%";
   document.getElementById('wind').textContent = 'Wind Speed: ' + details.wind.speed + " km/h";
}

function show_error(error) {
   weather_result.style.display = "none";
   errormessage.textContent = error;
}