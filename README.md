# WeatherNow

WeatherNow is a front-end weather dashboard built with React and Vite. It fetches live weather data from Open-Meteo and provides:

- Current weather conditions
- Daily forecast
- Hourly forecast
- Location search via Open-Meteo geocoding
- Temperature, wind speed, and precipitation unit toggles
- Light / dark theme support

## Features

- Automatic geolocation lookup on load
- Search suggestions for city names
- Open-Meteo weather data integration
- Stateful unit selection for:
  - Celsius / Fahrenheit
  - km/h / mph
  - mm / inches
- Responsive, modern UI using Tailwind CSS

## Tech stack

- React 19
- Vite
- Tailwind CSS
- Open-Meteo API
- ESLint
- lucide-react icons

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project structure

- `src/App.jsx` — main app logic and state management
- `src/components/` — UI components for header, search, and weather displays
- `src/context/` — unit and theme context providers
- `src/requestWeatherData.js` — weather API request helper
- `src/hooks/useDebounce.js` — debounced search input handling
- `public/images/weatherIcon/` — weather icon assets

## Notes

- If geolocation is unavailable or denied, the app currently logs a warning and uses the search workflow.
- Search results are limited to the top 10 matches from Open-Meteo.