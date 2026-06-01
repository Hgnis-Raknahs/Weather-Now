import { fetchWeatherApi } from "openmeteo";

async function getWeatherData(params) {
    const url = "https://api.open-meteo.com/v1/forecast";
    const responses = await fetchWeatherApi(url, params);
    // console.log(responses);

    // Process first location. Add a for-loop for multiple locations or weather models
    const response = responses[0];

    const current = response.current();
    const hourly = response.hourly();
    const daily = response.daily();

    // Note: The order of weather variables in the URL query and the indices below need to match!
    const weatherData = {
        current: {
            time: new Date(Number(current.time()) * 1000),
            temperature_2m: current.variables(0)?.value(),
            apparent_temperature: current.variables(1)?.value(),
            relative_humidity_2m: current.variables(2)?.value(),
            precipitation: current.variables(3)?.value(),
            wind_speed_10m: current.variables(4)?.value(),
            wind_direction_10m: current.variables(5)?.value(),
            weather_code: current.variables(6)?.value(),
            surface_pressure: current.variables(7)?.value(),
            is_day: current.variables(8)?.value(),
        },
        hourly: {
            time: Array.from(
                {
                    length:
                        (Number(hourly.timeEnd()) - Number(hourly.time())) /
                        hourly.interval(),
                },
                (_, i) =>
                    new Date(
                        (Number(hourly.time()) + i * hourly.interval()) * 1000,
                    ),
            ),
            temperature_2m: hourly.variables(0)?.valuesArray(),
            weather_code: hourly.variables(1)?.valuesArray(),
        },
        daily: {
            time: Array.from(
                {
                    length:
                        (Number(daily.timeEnd()) - Number(daily.time())) /
                        daily.interval(),
                },
                (_, i) =>
                    new Date(
                        (Number(daily.time()) + i * daily.interval()) * 1000,
                    ),
            ),
            weather_code: daily.variables(0)?.valuesArray(),
            temperature_2m_max: daily.variables(1)?.valuesArray(),
            temperature_2m_min: daily.variables(2)?.valuesArray(),
        },
    };

    // The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
    // console.log(
    //     `\nCurrent time: ${weatherData.current.time}\n`,
    //     `\nCurrent temperature_2m: ${weatherData.current.temperature_2m}`,
    //     `\nCurrent apparent_temperature: ${weatherData.current.apparent_temperature}`,
    //     `\nCurrent relative_humidity_2m: ${weatherData.current.relative_humidity_2m}`,
    //     `\nCurrent precipitation: ${weatherData.current.precipitation}`,
    //     `\nCurrent wind_speed_10m: ${weatherData.current.wind_speed_10m}`,
    //     `\nCurrent wind_direction_10m: ${weatherData.current.wind_direction_10m}`,
    //     `\nCurrent weather_code: ${weatherData.current.weather_code}`,
    //     `\nCurrent surface_pressure: ${weatherData.current.surface_pressure}`,
    //     `\nCurrent is_day: ${weatherData.current.is_day}`,
    // );
    // console.log("\nHourly data:\n", weatherData.hourly);
    // console.log("\nDaily data:\n", weatherData.daily);

    return weatherData;
}

export default getWeatherData;
