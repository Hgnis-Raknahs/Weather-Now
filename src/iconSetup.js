import sunny from "/images/weatherIcon/icon-sunny.webp";
import partlyCloudy from "/images/weatherIcon/icon-partly-cloudy.webp";
import overcast from "/images/weatherIcon/icon-overcast.webp";
import fog from "/images/weatherIcon/icon-fog.webp";
import drizzle from "/images/weatherIcon/icon-drizzle.webp";
import rain from "/images/weatherIcon/icon-rain.webp";
import snow from "/images/weatherIcon/icon-snow.webp";
import storm from "/images/weatherIcon/icon-storm.webp";

export const iconSetup = {
    0: { icon: sunny, weather: "Clear Sky" },
    1: { icon: sunny, weather: "Mainly Clear" },
    2: { icon: partlyCloudy, weather: "Partly Cloudy" },
    3: { icon: overcast, weather: "Overcast" },
    45: { icon: fog, weather: "Fog" },
    48: { icon: fog, weather: "Depositing Rime Fog" },
    51: { icon: drizzle, weather: "Light Drizzle" },
    53: { icon: drizzle, weather: "Moderate Drizzle" },
    55: { icon: drizzle, weather: "Dense Drizzle" },
    56: { icon: drizzle, weather: "Light Freezing Drizzle" },
    57: { icon: drizzle, weather: "Dense Freezing Drizzle" },
    61: { icon: rain, weather: "Slight Rain" },
    63: { icon: rain, weather: "Moderate Rain" },
    65: { icon: rain, weather: "Heavy Rain" },
    66: { icon: rain, weather: "Light Freezing Rain" },
    67: { icon: rain, weather: "Heavy Freezing Rain" },
    71: { icon: snow, weather: "Slight Snow Fall" },
    73: { icon: snow, weather: "Moderate Snow Fall" },
    75: { icon: snow, weather: "Heavy Snow Fall" },
    77: { icon: snow, weather: "Snow Grains" },
    80: { icon: rain, weather: "Slight Rain Showers" },
    81: { icon: rain, weather: "Moderate Rain Showers" },
    82: { icon: rain, weather: "Violent Rain Showers" },
    85: { icon: snow, weather: "Slight Snow Showers" },
    86: { icon: snow, weather: "Heavy Snow Showers" },
    95: { icon: storm, weather: "Thunderstorm" },
    96: { icon: storm, weather: "Thunderstorm with Slight Hail" },
    99: { icon: storm, weather: "Thunderstorm with Heavy Hail" },
};
