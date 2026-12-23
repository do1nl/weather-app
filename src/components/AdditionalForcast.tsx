import type { Coords, WeatherData } from "../types"
import Card from "./Card"

type AdditionalForcastProps = {
  weatherData: WeatherData;
  coords: Coords
}

export default function AdditionalForcast({weatherData}: AdditionalForcastProps) {
  const currentWeather = weatherData.current
  const currentWeatherUnits = weatherData.current_units

  const additionalDetails = {
    seaLevelPressure: currentWeather.pressure_msl + currentWeatherUnits.pressure_msl,
    cloudiness: currentWeather.cloud_cover + currentWeatherUnits.cloud_cover,
    surfacePressure: currentWeather.surface_pressure + currentWeatherUnits.surface_pressure,

    windSpeed: currentWeather.wind_speed_10m + currentWeatherUnits.wind_speed_10m,
    windDirection: currentWeather.wind_direction_10m + currentWeatherUnits.wind_direction_10m,
    windGust: currentWeather.wind_gusts_10m + currentWeatherUnits.wind_gusts_10m,
  }

  return (
    <Card title="Additional Details">
      {Object.entries(additionalDetails).map(([index, value]) => {
        return <h1>{index} - {value}</h1>
      })}
    </Card>
  )
}