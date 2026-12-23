type WeatherCondition = {
    description: string;
    icon: string;
}

export function getWeatherCondition(code: number): WeatherCondition {
  if (code === 0) return { description: "Sunny", icon: "☀️" };
  if (code === 1) return { description: "Mainly clear", icon: "🌤️" };
  if (code === 2) return { description: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { description: "Cloudy", icon: "☁️" };
  if (code === 45 || code === 48) return { description: "Foggy", icon: "🌫️" };
  if (code >= 51 && code <= 57) return { description: "Drizzle", icon: "🌦️" };
  if (code >= 61 && code <= 67) return { description: "Rain", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { description: "Snow", icon: "🌨️" };
  if (code >= 80 && code <= 82) return { description: "Rain showers", icon: "🌧️" };
  if (code >= 85 && code <= 86) return { description: "Snow showers", icon: "🌨️" };
  if (code >= 95 && code <= 99) return { description: "Thunderstorm", icon: "⛈️" };

  return { description: "Unknown", icon: "❓" };
}

export function isRaining(code: number): boolean {
  return (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95 && code <= 99)
}