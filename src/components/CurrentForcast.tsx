import type { Coords, WeatherData } from '../types'
import Card from './Card'
import { getWeatherCondition, isRaining } from '../utilities/weather'
import { LuSun, LuMoon } from "react-icons/lu";
import { WiHumidity } from "react-icons/wi";

type Props = {
  weatherData: WeatherData;
  coords: Coords
}

export default function CurrentForcast({weatherData}: Props) {
  const currentWeather = weatherData.current

  const condition = getWeatherCondition(currentWeather.weather_code)
  const d = new Date(currentWeather.time)

  const date = d.toLocaleDateString(undefined, {day: "2-digit", month: "short"})
  const day = d.toLocaleString(undefined, { weekday: "long" })
  const time = d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", hour12: true })

  const timeOfDay = (currentWeather.is_day === 0) ? "Night" : "Day"
  const raining = isRaining(currentWeather.weather_code)

  return (
    <Card title={"Current Weather"}>
      <div className="flex flex-col items-center">
        <h1 className="text-6xl font-bold my-4">{currentWeather.temperature_2m}°C</h1>
        <div className="flex gap-1 items-center">
          <span className="text-3xl">{condition.icon}</span>
          <span className="text-xl">{condition.description}</span>
        </div>
        <h1 className="text-md my-2">{day} {date}</h1>
        <div className="flex flex-col my-5 items-center">
          <h1 className="text-md text-gray-300">Time</h1>
          <h1 className="text-3xl font-semibold">{time}</h1>
        </div>
        
        <div className="flex my-4 gap-10">
          <div className="flex flex-col items-center">
            {(timeOfDay) === "Day" ? (
              <LuSun className="text-xl"/>
            ): (
              <LuMoon className="text-xl"/>
            )}
            
            <h1>{timeOfDay}</h1>
          </div>

          <div className="flex flex-col items-center">
            <WiHumidity className="text-xl"/>
            <h1>{currentWeather.relative_humidity_2m + weatherData.current_units.relative_humidity_2m}</h1>
          </div>
        </div>
      </div>
    </Card>
  )
}