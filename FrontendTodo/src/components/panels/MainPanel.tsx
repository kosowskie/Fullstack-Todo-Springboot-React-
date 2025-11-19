import React, { useEffect, useState } from "react";
import TaskPanel from "@panels/TaskPanel";
import WeatherPanel from "@panels/WeatherPanel";

const weatherBackgrounds: Record<string, string> = {
    0: "src/assets/backgrounds/sun.jpg",
    1: "src/assets/backgrounds/sun.jpg",
    2: "src/assets/backgrounds/partly_cloudy.jpg",
    3: "src/assets/backgrounds/cloudy.jpg",
    51: "src/assets/backgrounds/drizzle.jpg",
    61: "src/assets/backgrounds/rain.jpg",
    71: "src/assets/backgrounds/snow.jpg",
    95: "src/assets/backgrounds/thunder.jpg",
    default: "src/assets/backgrounds/sun.jpg",
};

const MainPanel: React.FC = () => {
    const [weatherCode, setWeatherCode] = useState<number>(-1);

    useEffect(() => {
        const fetchWeather = async () => {
            const url =
                "https://api.open-meteo.com/v1/forecast?latitude=52.23&longitude=21.01&current=weather_code&timezone=Europe%2FWarsaw";

            const res = await fetch(url);
            const data = await res.json();

            const code = data?.current?.weather_code;
            if (typeof code === "number") {
                setWeatherCode(code);
                console.log(code);
            } else {
                setWeatherCode(0);
            }
        };

        fetchWeather();
    }, []);


    const bgImg = Object.prototype.hasOwnProperty.call(weatherBackgrounds, String(weatherCode))
        ? weatherBackgrounds[String(weatherCode)]
        : weatherBackgrounds.default;

    return (
        <div className="relative z-10 flex justify-center items-start gap-16 h-full">
            <div
                className="fixed inset-0 w-screen h-screen bg-cover bg-center"
                style={{ backgroundImage: `url(${bgImg})` }}
            ></div>

            <div className="relative z-10 flex gap-8 p-8 h-[600px]">
                <WeatherPanel />
                <TaskPanel />
            </div>
        </div>
    );
};

export default MainPanel;
