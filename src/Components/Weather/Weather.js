import "./Weather.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass , faSun} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
// import cloud_icon from "../../assets/cloud.png";
// import cloudy_icon from "../../assets/cloudy.png";
// import heavy_rain_icon from "../../assets/heavy-rain.png";
// import snow_icon from "../../assets/snow.png";
// import sun_icon from "../../assets/sun.png";


function Weather() {
  
  const inputRef = useRef()
  const [weatherData, setWeatherData]  = useState(false);
//   const allIcons = {
//   "01d": sun_icon,
//   "01n": sun_icon,
//   "02d": cloud_icon,
//   "02n": cloud_icon,
//   "03d": cloud_icon,
//   "03n": cloud_icon,
//   "04d": cloudy_icon,
//   "04n": cloudy_icon,
//   "09d": heavy_rain_icon,
//   "09n": heavy_rain_icon,
//   "10d": heavy_rain_icon,
//   "10n": heavy_rain_icon,
//   "13d": snow_icon,
//   "13n": snow_icon,
// };

  const Search = async (city) => {
    if(city === ""){
      alert("Enter City Name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=56fb1388e5e8053cf8052ae6512c016c`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
     // const icon = allIcons[city.weather[0].icon] || cloud_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature : Math.floor(data.main.temp),
        location: data.name,
       // icon : icon
      })
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  useEffect(() => {
    Search("America");
  }, []);

  return (
    <div className="app">
      <div className="weather">

        {/* 🔍 Search Section */}
        <div className="search-bar">
          <input ref={inputRef} type="text" placeholder="Search city..." />
          <button onClick={() =>Search(inputRef.current.value)}>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </div>

        {/* 🌤 Weather Info Section */}
        <div className="weather-info">
          <h2>{weatherData.location}</h2>
          <h3>{weatherData.temperature}°C</h3>
          <p>clear sky</p>
          <FontAwesomeIcon icon={faSun} />


          <div className="extra-info">
            <p> {weatherData.humidity}% <br />Humidity</p>
            <p>{weatherData.windSpeed}km/h <br />Wind speed</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Weather;
