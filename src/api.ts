import type { WeatherData } from "./types"

export async function getWeather(latitude: number, longitude: number): Promise<WeatherData> {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`)

    if (!res.ok) {
        throw new Error("Failed to fetch weather data")
    }

    const data: WeatherData = await res.json()

    return data
}