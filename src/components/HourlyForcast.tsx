import type { Coords, WeatherData } from "../types"
import { getWeatherCondition } from "../utilities/weather"
import Card from "./Card"

type HourlyForcastProps = {
  weatherData: WeatherData;
  coords: Coords
}

type HourlyData = {
  [day: string]: {
    [time: string]: {
      precipitation_probability: number;
      weather_code: number;
      temperature_2m: number;
    }
  }
}
export default function HourlyForcast({weatherData}: HourlyForcastProps) {
  const hourlyData: HourlyData = {}

  for (const [index, time] of weatherData.hourly.time.entries()) {
    const date = new Date(time)

    const t = date.toLocaleTimeString (undefined, { hour: "2-digit", minute: "2-digit" })
    const day = date.toLocaleDateString(undefined, { month: "short", day: "numeric" })

    const dayData = hourlyData[day] ?? (hourlyData[day] = {})

    dayData[t] = {
      precipitation_probability: weatherData.hourly.precipitation_probability[index],
      weather_code: weatherData.hourly.weather_code[index],
      temperature_2m: weatherData.hourly.temperature_2m[index]
    }
  }

  console.log(hourlyData)

  return (
    <Card title="Hourly Forecast">
      <div className="flex flex-col gap-4 w-full min-w-0 bg-zinc-900">
        {Object.entries(hourlyData).map(([day, hours]) => {
          return (
            <div key={day} className="flex flex-col w-5/6 min-w-0 overflow-x-auto scrollbar-hide mx-auto border-b border-zinc-600 pb-10">
              <span className="font-semibold text-2xl my-2">{day}</span>

              <div className="flex w-max flex-nowrap gap-1">
                {Object.entries(hours).map(([hour, data]) => {
                  const weatherCondition = getWeatherCondition(data.weather_code)

                  return (
                    <div key={hour} className="flex flex-col shrink-0 min-w-18 bg-zinc-800 items-center px-10">
                      <span className="font-semibold text-lg text-gray-300">{hour}</span>
                      <span className="text-lg">{weatherCondition.icon}</span>

                      <span className="font-semibold text-lg">{data.temperature_2m}°C</span>

                      <span className="text-gray-300">Rain</span>
                      <span className="text-gray-300">{data.precipitation_probability}%</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* {weatherData.hourly.time.map((date, index) => {
        const temperature = weatherData.hourly.temperature_2m[index]
        const precipitationChance = weatherData.hourly.precipitation_probability[index]

        const weatherCondition = getWeatherCondition(weatherData.hourly.weather_code[index])

        const day = new Date(`${date}`).toLocaleDateString(undefined, { weekday: "short", month: "short", hour: "2-digit", minute: "2-digit" });
        
        return (
          <div className="flex flex-col items-center bg-zinc-800 my-2">
            <span>{day}</span>
            <span>{weatherCondition.icon}</span>

            <span>Rain</span>
            <span>{precipitationChance}%</span>
          </div>
        )
        return <h1>{day} Temp {temperature} Rain {precipitationChance} Condition {weatherCondition.icon}</h1>
      })} */}
    </Card>
  )
}