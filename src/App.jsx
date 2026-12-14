import { useState } from 'react'
import{WeatherBox} from './Components'
import useWeatherInfo from './hooks/useWeatherInfo'
import './App.css'

function App() {
  const [city, setCity] = useState();

  const weatherInfo =useWeatherInfo(city);

  const handleSearch = (e) =>{
  e.preventDefault();
  
  const cityName =e.target.city.value;

    if (cityName !== "") {
      setCity(cityName);
    }

 };
  return (
    <div className="app">
      <WeatherBox
        weatherInfo={weatherInfo}
        handleSearch={handleSearch}
      />
    </div>
  )
}

export default App
