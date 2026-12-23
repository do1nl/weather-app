import { useEffect, useState } from "react"
import { getWeather } from "./api"
import DailyForcast from "./components/DailyForcast";
import type { WeatherData } from "./types";
import HourlyForcast from "./components/HourlyForcast";
import CurrentForcast from "./components/CurrentForcast";
import AdditionalForcast from "./components/AdditionalForcast";

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      const weather = await getWeather(53,-1);
      setWeatherData(weather)
    }

    fetchWeather()
  }, [])
 
  console.log(weatherData)

  return (
    <div className="flex flex-col gap-8 overflow-x-hidden">
      {weatherData && (
        <>
          <CurrentForcast weatherData={weatherData} />
          <HourlyForcast weatherData={weatherData}/> 
          <DailyForcast weatherData={weatherData} />
          <AdditionalForcast weatherData={weatherData} />
        </>
      )}
      
    </div>
  )
}

export default App