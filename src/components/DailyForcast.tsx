import type { Coords, WeatherData } from '../types'

import Card from './Card'
import { getWeatherCondition } from '../utilities/weather';

type DailyForcastProps = {
  weatherData: WeatherData
  coords: Coords
}

export default function DailyForcast({weatherData}: DailyForcastProps) {
  

  return (
    <Card title="Daily Forecast">

      {weatherData.daily.time.map((date, index) => {
        const minTemp = weatherData.daily.temperature_2m_min[index]
        const maxTemp = weatherData.daily.temperature_2m_max[index]
        const avgTemp = weatherData.daily.temperature_2m_mean[index]

        const weatherCondition = getWeatherCondition(weatherData.daily.weather_code[index])
        
        const day = new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "short" });

        return (
          <div key={day} className="flex flex-row justify-between">
            <span className="w-10">{day}</span>
            <span className="flex-1 text-center">{weatherCondition.icon}</span>
            <span className="flex-1 text-center">{Math.round(minTemp)}°C</span>
            <span className="flex-1 text-center">{Math.round(maxTemp)}°C</span>
            <span className="font-bold flex-1 text-center">{avgTemp}°C</span>
          </div>
        )
      })}
    </Card>
  )
}