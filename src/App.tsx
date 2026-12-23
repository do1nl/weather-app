import { useEffect, useState } from "react"
import { getWeather } from "./api"
import DailyForcast from "./components/DailyForcast";
import type { Coords, WeatherData } from "./types";
import HourlyForcast from "./components/HourlyForcast";
import CurrentForcast from "./components/CurrentForcast";
import AdditionalForcast from "./components/AdditionalForcast";
import Map from "./components/Map";

function App() {
  const [coords, setCoords] = useState<Coords>({lat: 0, lon: 0})
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      const weather = await getWeather(coords.lat, coords.lon);
      setWeatherData(weather)
    }

    fetchWeather()
  }, [coords])
 
  console.log(weatherData)

  const onMapClick = (lat: number, lon: number) => {
    setCoords({lat, lon})
  }

  return (
    <div className="flex flex-col gap-8 overflow-x-hidden">
      {weatherData && (
        <>
          <Map coords={coords} onMapClick={onMapClick} />
          <CurrentForcast weatherData={weatherData} coords={coords}/>
          <HourlyForcast weatherData={weatherData} coords={coords}/> 
          <DailyForcast weatherData={weatherData} coords={coords} />
          <AdditionalForcast weatherData={weatherData} coords={coords} />
        </>
      )}
      
    </div>
  )
}

export default App