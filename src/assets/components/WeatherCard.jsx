// import React from 'react';

// function WeatherCard({ data }) {
//   if (!data) return null;

//   return (
//     <div className="weather-card">
//       <h2>{data.name}</h2>
//       <p>{data.weather[0].main}</p>
//       <p>{data.weather[0].description}</p>
//       <p>Temperature: {Math.round(data.main.temp)}°C</p>
//       <p>Humidity: {data.main.humidity}%</p>
//       <p>Wind: {data.wind.speed} m/s</p>
//     </div>
//   );
// }

// export default WeatherCard;

import React from 'react';
import '../../styles.css';

function WeatherCard({ data }) {
    if (!data) return null;

    const currentDate = new Date().toLocaleString('en-GB', {
        weekday: 'long',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <div className="weather-ui">
            <div className="left-section">
                <h1 className="temp">{Math.round(data.main.temp)}°</h1>
                <div className="location">
                    <h2>{data.name}</h2>
                    <p>{currentDate}</p>
                    <p className="weather-type">{data.weather[0].main}</p>
                </div>
            </div>

            <div className="right-section">
                {/* <input className="search-input" placeholder="Another location" />
        <div className="suggestions">
          {['Birmingham', 'Manchester', 'New York', 'California'].map((city) => (
            <div key={city} className="city">{city}</div>
          ))}
        </div> */}

                <div className="weather-details">
                    <h3>Weather Details</h3>
                    <div className="details-row">
                        <span>Cloudy</span>
                        <span>{data.clouds.all}%</span>
                    </div>
                    <div className="details-row">
                        <span>Humidity</span>
                        <span>{data.main.humidity}%</span>
                    </div>
                    <div className="details-row">
                        <span>Wind</span>
                        <span>{data.wind.speed} km/h</span>
                    </div>
                    <div className="details-row">
                        <span>Rain</span>
                        <span>{data.rain ? data.rain['1h'] : '0'} mm</span>
                    </div>
                    {/* <div className="details-row">
                        <span>Pressure</span>
                        <span>{data.main.pressure} hPa</span>
                    </div>
                    <div className="details-row">
                        <span>Visibility</span>
                        <span>{(data.visibility / 1000).toFixed(1)} km</span>
                    </div> */}
                </div>
            </div>
        </div>
    );
}

export default WeatherCard;
