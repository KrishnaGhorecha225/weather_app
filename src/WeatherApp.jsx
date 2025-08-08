// import React, { useState } from 'react';
// import axios from 'axios';
// import WeatherCard from './assets/components/WeatherCard';

// function WeatherApp() {
//   const [city, setCity] = useState('');
//   const [weatherData, setWeatherData] = useState(null);
//   const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

//   const getWeather = async () => {
//     if (!city) return;
//     try {
//       const res = await axios.get(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
//       );
//       setWeatherData(res.data);
//     } catch (error) {
//       alert("City not found!");
//       setWeatherData(null);
//     }
//   };

//   return (
//     <div className="container">
//       <h1>Weather App 🌤️</h1>
//       <input
//         type="text"
//         placeholder="Enter City Name"
//         value={city}
//         onChange={(e) => setCity(e.target.value)}
//       />
//       <button onClick={getWeather}>Get Weather</button>

//       <WeatherCard data={weatherData} />
//     </div>
//   );
// }

// export default WeatherApp;

import React, { useState } from 'react';
import axios from 'axios';
import WeatherCard from './assets/components/WeatherCard';
import './App.css';

function WeatherApp() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async () => {
    if (!city) return;
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      setWeatherData(res.data);
    } catch (error) {
      alert("City not found!");
      setWeatherData(null);
    }
  };

  return (
    <div className="container">
      <h1>Weather App 🌤️</h1>
      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Get Weather</button>
      

      <WeatherCard data={weatherData} />
    </div>
  );
}

export default WeatherApp;
            