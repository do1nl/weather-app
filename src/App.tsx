import { useEffect, useState } from "react"
import { getWeather } from "./api"

function App() {
  const [temperature, setTemperature] = useState<number | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      const weather = await getWeather(50,50);
      console.log(weather)
      setTemperature(weather.current.temperature_2m)
    }

    fetchWeather()
  }, [])

  console.log(temperature)

  return (
    <div>
      {temperature}
    </div>
  )
}

export default App
