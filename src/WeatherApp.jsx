import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import "./App.css"; // Make sure you have the global styles and animation here

export default function WeatherApp() {
    const [WeatherInfo, setWeatherInfo] = useState({
        city: "Harda",
        feelsLike: 35.78,
        humidity: 73,
        tempMax: 30,
        temp: 30,
        tempMin: 30,
        weather: "light rain",
    });

    // Callback to update state from SearchBox
    const updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div style={{ textAlign: "center", position: "relative", overflow: "hidden", minHeight: "100vh" }}>
            {/* Floating animated background icons */}
            <img
                src="https://cdn-icons-png.flaticon.com/512/1163/1163661.png"
                className="weather-icon"
                alt="cloud"
            />
            <img
                src="https://cdn-icons-png.flaticon.com/512/869/869869.png"
                className="weather-icon"
                alt="sun"
            />

            <h2>Weather App by Me</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={WeatherInfo} />
        </div>
    );
}
