import React from "react";
import "@styles/items/WeatherInFutureItemStyle.css";

interface Props {
    label: string;
    icon: string;
    temperature: number;
}

const WeatherInFutureItem: React.FC<Props> = ({ label, icon, temperature }) => {
    return (
        <div className="weather-future-item">
            <p className="weather-future-label">{label}</p>
            <img src={icon} className="weather-future-icon" />
            <p className="weather-future-temp">{temperature}°C</p>
        </div>
    );
};

export default WeatherInFutureItem;
