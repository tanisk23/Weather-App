import React from "react"
import './WeatherBox.css'


function WeatherBox({weatherInfo, handleSearch}){ 
    return(
        <div className="Weather-box">
            <h1>Weather App</h1>

            {/* Search Form */}
            <form onSubmit ={handleSearch}>
                 <input type="text"
                 name="city"
                placeholder="Enter location" 
                />
                <button type="submit">
                Search</button>
            </form>
            

      {/* weather Information */}
      {weatherInfo && weatherInfo.current && (
        <div className="weather-info">

          <h2>
            {weatherInfo.location.name}
          </h2>
           <p>
            Feels Like: {weatherInfo.current.temp_c} °C
          </p>

            <p>
           Condition: {weatherInfo.current.condition.text}
           </p> 

          <img
            src={`https:${weatherInfo.current.condition.icon}`}
            alt="Weather icon"
          />
           <p>
            Humidity: {weatherInfo.current.humidity}%
          </p>

          <p>
            Wind Speed: {weatherInfo.current.wind_kph} km/h
          </p>

            </div>

      )}

    </div>
  );
}

export default WeatherBox