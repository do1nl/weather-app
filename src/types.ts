type DailyUnits = {
    time: string;
    temperature_2m_max: string;
    temperature_2m_min: string;
    weather_code: string;
}

type DailyWeather = {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    temperature_2m_mean: number[];
    weather_code: number[];
};

type HourlyUnits = {
    time: string;
    temperature_2m: string;
    precipitation_probability: string;
    weather_code: string;
};

type HourlyWeather = {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    weather_code: number[];
};

type CurrentUnits = {
  time: string;
  interval: string;
  temperature_2m: string;
  wind_speed_10m: string;
  surface_pressure: string;
  pressure_msl: string;
  cloud_cover: string;
  wind_gusts_10m: string;
  wind_direction_10m: string;
  weather_code: string;
  precipitation: string;
  relative_humidity_2m: string;
  is_day: string;
  showers: string;
};

type CurrentWeather = {
  time: string;
  interval: number;
  temperature_2m: number;
  wind_speed_10m: number;
  surface_pressure: number;
  pressure_msl: number;
  cloud_cover: number;
  wind_gusts_10m: number;
  wind_direction_10m: number;
  weather_code: number;
  precipitation: number;
  relative_humidity_2m: number;
  is_day: number;
  showers: number;
};

export type WeatherData = {
    latitude: number;
    longitude: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    elevation: number;
    current_units: CurrentUnits;
    current: CurrentWeather;
    
    daily_units: DailyUnits;
    daily: DailyWeather;

    hourly_units: HourlyUnits;
    hourly: HourlyWeather;
}

export type Coords = {
    lat: number;
    lon: number
}