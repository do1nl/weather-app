import type { WeatherData } from "./types"

export async function getWeather(latitude: number, longitude: number): Promise<WeatherData> {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,surface_pressure,pressure_msl,cloud_cover,wind_gusts_10m,wind_direction_10m,weather_code,precipitation,relative_humidity_2m,is_day,showers&daily=temperature_2m_max,temperature_2m_min,temperature_2m_mean,weather_code&hourly=temperature_2m,precipitation_probability,weather_code`)

    if (!res.ok) {
        throw new Error("Failed to fetch weather data")
    }

    const data: WeatherData = await res.json()

    return data
}