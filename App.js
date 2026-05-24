import { useState } from "react";
import "./App.css";
 function App(){
const [city,setCity]=useState("");
const [weather,setWeather]=useState(null);
const getWeather =async ()=>{
    if(city==="")return;
    const apiKey ="875f7da8cf48128a84804b956685cb94";
    const url=
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await  fetch(url);
    const data = await response.json();
    setWeather(data);

};
return (
    <div className="container">
        <h1>Weather App</h1>
        <div className="search-box">
            <input type="text"placeholder="Enter city"value={city}onChange={(e)=>setCity(e.target.value)}
            onKeyDown={(e)=>e.key ==="Enter"&& getWeather()}/>
        
            <button onClick={getWeather}>
                    Search
            </button>
        </div>
        {weather && weather.main &&(
            <div className="weather-card">
                <h2>{weather.name}</h2>
                <p>Country:{weather.sys.country}</p>
                <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}alt="weather icon"/>
                <h1>{weather.main.temp}
                   °C</h1>
                   <p>Feels Like:{weather.main.feels_like} °C</p>
                   <p>Min Temp:{weather.main.temp_min} °C</p>
                   <p>Max Temp:{weather.main.temp_max} °C</p>
                   <p>{weather.weather[0].main}</p>
                   <p>Humidity :{weather.main.Humidity}%</p>
                   <p>Wind:{weather.wind.speed}km/h</p>


            </div>
        )}
    </div>
);
}

export default App;
