import React, { useEffect, useState } from "react";

import WeatherInFutureItem from "@items/WeatherInFutureItem";

import "@styles/panels/WeatherPanelStyle.css";

interface WeatherData {
    temp: number;
    feels_like: number;
    weatherCode: number;
}

const weatherIconMap: Record<number, string> = {
    0: "src/assets/icons/sun.png",
    1: "src/assets/icons/sun.png",
    2: "src/assets/icons/partly_cloudy.png",
    3: "src/assets/icons/cloudy.png",
    45: "src/assets/icons/fog.png",
    48: "src/assets/icons/fog.png",
    51: "src/assets/icons/drizzle.png",
    61: "src/assets/icons/rain.png",
    71: "src/assets/icons/snow.png",
    95: "src/assets/icons/thunder.png",
};

const WeatherPanel: React.FC = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [forecastHourTemp, setForecastHourTemp] = useState<number | null>(null);
    const [forecastHourCode, setForecastHourCode] = useState<number | null>(null);
    const [forecastTomorrowTemp, setForecastTomorrowTemp] = useState<number | null>(null);
    const [forecastTomorrowCode, setForecastTomorrowCode] = useState<number | null>(null);

    useEffect(() => {
        const fetchWeather = async () => {
            const url =
                "https://api.open-meteo.com/v1/forecast?latitude=52.23&longitude=21.01&current=temperature_2m,apparent_temperature,weather_code&hourly=temperature_2m,weather_code&daily=temperature_2m_max,weather_code&timezone=Europe%2FWarsaw";

            const response = await fetch(url);
            const data = await response.json();

            const now = new Date();
            const hourIndex = now.getHours() + 4;
            const tomorrowIndex = 1;

            setWeather({
                temp: Math.round(data.current.temperature_2m),
                feels_like: Math.round(data.current.apparent_temperature),
                weatherCode: data.current.weather_code,
            });

            setForecastHourTemp(Math.round(data.hourly.temperature_2m[hourIndex]));
            setForecastHourCode(data.hourly.weather_code[hourIndex]);
            setForecastTomorrowTemp(Math.round(data.daily.temperature_2m_max[tomorrowIndex]));
            setForecastTomorrowCode(data.daily.weather_code[tomorrowIndex]);
        };

        fetchWeather();
    }, []);

    if (!weather)
        return <p className="weather-loading">Loading weather...</p>;

    const forecastHourLabel = `${(new Date().getHours() + 4).toString().padStart(2, "0")}:00`;
    const forecastTomorrowLabel = `${new Date().getDate() + 1}/${new Date().getMonth() + 1}`;

    return (
        <div className="weather-panel">
            <h2 className="weather-title">Warszawa</h2>

            <div className="weather-current-box mb-6">
                <img
                    src={weatherIconMap[weather.weatherCode] || "/icons/default.png"}
                    className="weather-icon"
                />
                <p className="weather-temp">
                    {weather.temp}°C{" "}
                    <span className="weather-feels">
                        {weather.feels_like}°C
                    </span>
                </p>
            </div>


            <div className="weather-future-row mt-6">
                <WeatherInFutureItem
                    label={forecastHourLabel}
                    icon={weatherIconMap[forecastHourCode ?? 0]}
                    temperature={forecastHourTemp ?? 0}
                />
                <WeatherInFutureItem
                    label={forecastTomorrowLabel}
                    icon={weatherIconMap[forecastTomorrowCode ?? 0]}
                    temperature={forecastTomorrowTemp ?? 0}
                />
            </div>
        </div>
    );
};

export default WeatherPanel;
