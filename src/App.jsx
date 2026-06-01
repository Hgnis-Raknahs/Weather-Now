import { useEffect, useEffectEvent, useState } from "react";
import Header from "./components/Header";
import { TempUnitProvider } from "./context/tempUnit";
import { WindUnitProvider } from "./context/windUnit";
import { PptUnitProvider } from "./context/pptUnit";
import { ThemeUnitProvider } from "./context/theme";
import Search from "./components/search/Search";
import getWeatherData from "./requestWeatherData";
import CurrentWeather from "./components/weather/CurrentWeather";
import { iconSetup } from "./iconSetup";
import DailyWeatherWrapper from "./components/weather/DailyWeatherWrapper";
import HourWeatherWrapper from "./components/weather/HourWeatherWrapper";
import useDebounce from "./hooks/useDebounce";

function App() {
    const [showWeatherDetailsBox, setShowWeatherDetailsBox] = useState(false);

    // Theme state
    const [isDarkMode, setIsDarkMode] = useState(true);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    // Update html dark class when theme changes
    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);
    }, [isDarkMode]);

    const [tempUnit, setTempUnit] = useState(true);

    const changeTempUnit = () => {
        setTempUnit(!tempUnit);
    };

    const [windUnit, setWindUnit] = useState(true);

    const changeWindUnit = () => {
        setWindUnit(!windUnit);
    };

    const [pptUnit, setPptUnit] = useState(true);

    const changePptUnit = () => {
        setPptUnit(!pptUnit);
    };

    const [showUnitDropDown, setShowUnitDropDown] = useState(false);

    // todo: optimize location info
    const [currentLocation, setCurrentLocation] = useState({});

    async function getUserLocation(lat, long) {
        const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${long}&localityLanguage=en`,
        );
        const data = await response.json();
        setCurrentLocation({
            latitude: data.latitude,
            longitude: data.longitude,
            timezone: data.localityInfo.informative[1].name,
            name: data.city,
            country: data.countryName,
        });
    }

    if (Object.keys(currentLocation).length === 0) {
        if ("geolocation" in navigator) {
            /* geolocation is available */
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    getUserLocation(latitude, longitude);
                },
                (error) => {
                    console.error(`Error (${error.code}): ${error.message}`);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                },
            );
        } else {
            /* geolocation IS NOT available */
            console.warn("Geolocation is not available on your device");
            alert("Geolocation is not available on your device");
        }
    }

    // console.log(currentLocation);

    // console.log(latitude, longitude);

    function setLocation(locationInfo) {
        setCurrentLocation(locationInfo);
        setSearchItems([]);
    }

    // store 10 search options
    const [searchItems, setSearchItems] = useState([]);
    console.log(searchItems);

    const [userInput, setUserInput] = useState("");
    // console.log(userInput);

    const debouncedUserInput = useDebounce(userInput, 800);
    // if (!debouncedUserInput) setSearchItems([]);
    // if (!userInput)
    //   debouncedUserInput = null

    function setInput(val) {
        setUserInput(val);
    }

    // console.log(currentLocation.name);
    // console.log(userInput);

    useEffect(() => {
        if (!userInput || userInput.trim().length <= 1) {
            setSearchItems([]);
            return;
        }

        if (
            !debouncedUserInput ||
            debouncedUserInput.length <= 1 ||
            currentLocation.name === userInput
        ) {
            return;
        }

        let isMounted = true;

        fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(debouncedUserInput)}&count=10&language=en&format=json`,
        )
            .then((res) => res.json())
            .then((data) => {
                if (isMounted) {
                    setSearchItems(data.results ?? []);
                }
            })
            .catch((err) => console.error("Fetch error:", err));

        // 4. Correct cleanup function to prevent race conditions
        return () => {
            isMounted = false;
        };
    }, [currentLocation.name, debouncedUserInput, userInput]);

    const [weatherData, setWeatherdata] = useState({
        current: {},
        daily: {},
        // daily: { time: [] },
        hourly: {},
    });

    // console.log(weatherData);

    const setDataWeather = useEffectEvent((res) => {
        setWeatherdata(res);
        setShowWeatherDetailsBox(true);
    });

    useEffect(() => {
        if (Object.keys(currentLocation).length > 0) {
            const params = {
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
                daily: [
                    "weather_code",
                    "temperature_2m_max",
                    "temperature_2m_min",
                ],
                hourly: ["temperature_2m", "weather_code"],
                current: [
                    "temperature_2m",
                    "apparent_temperature",
                    "relative_humidity_2m",
                    "precipitation",
                    "wind_speed_10m",
                    "wind_direction_10m",
                    "weather_code",
                    "surface_pressure",
                    "is_day",
                ],
                timezone: currentLocation.timezone ?? "",
                temperature_unit: tempUnit ? "celsius" : "fahrenheit",
                wind_speed_unit: windUnit ? "kmh" : "mph",
                precipitation_unit: pptUnit ? "mm" : "inch",
            };

            async function getData() {
                const result = await getWeatherData(params);
                return setDataWeather(result);
            }
            getData();
        }
    }, [currentLocation, pptUnit, tempUnit, windUnit]);

    const icon = iconSetup[weatherData?.current?.weather_code] ?? "";

    const dailyInfo = [];
    const days = [];
    if (Object.keys(weatherData.daily).length !== 0) {
        for (let i = 0; i < 7; i++) {
            const dateObj = new Date(
                weatherData.daily.time ? weatherData.daily.time[i] : "",
            );
            const day = dateObj.toLocaleDateString("en", { weekday: "short" });
            const fullDayName = dateObj.toLocaleDateString("en", {
                weekday: "long",
            });
            days.push(fullDayName);
            dailyInfo.push({
                id: i,
                day: day,
                fullDayName: fullDayName,
                icon: weatherData.daily.weather_code
                    ? iconSetup[weatherData.daily.weather_code[i]]
                    : "",
                max: weatherData.daily.temperature_2m_max
                    ? weatherData.daily.temperature_2m_max[i].toFixed(0)
                    : "",
                min: weatherData.daily.temperature_2m_min
                    ? weatherData.daily.temperature_2m_min[i].toFixed(0)
                    : "",
            });
        }
    }

    // console.log(days);

    // console.log(Object.keys(weatherData.hourly));
    // console.log(searchItems);

    return (
        <>
            <ThemeUnitProvider value={{ isDarkMode, toggleTheme }}>
                <TempUnitProvider value={{ tempUnit, changeTempUnit }}>
                    <WindUnitProvider value={{ windUnit, changeWindUnit }}>
                        <PptUnitProvider value={{ pptUnit, changePptUnit }}>
                            <div className="mx-auto max-w-360 w-full min-w-100 p-3.5 flex flex-col gap-8">
                                {/* Header */}
                                <Header
                                    showUnitDropDown={showUnitDropDown}
                                    setShowUnitDropDown={setShowUnitDropDown}
                                    isDarkMode={isDarkMode}
                                    toggleTheme={toggleTheme}
                                />
                                <article className="w-full text-center text-preset-2 mt-12 mb-12 ">
                                    <h1 className="text-neutral900 dark:text-white px-2 select-none duration-1500">
                                        How's the sky looking today?
                                    </h1>
                                </article>
                                {/* searchbar */}
                                <Search
                                    currentLocation={currentLocation}
                                    userInput={userInput}
                                    setInput={setInput}
                                    searchItems={searchItems}
                                    setSearchItems={setSearchItems}
                                    setLocation={setLocation}
                                />
                                {/* rest part */}
                                {showWeatherDetailsBox && (
                                    <div className="flex flex-col gap-8 lg:flex-row">
                                        <div className="flex flex-col gap-8 justify-between">
                                            <CurrentWeather
                                                weatherDataCurrent={
                                                    weatherData.current
                                                }
                                                location={currentLocation.name}
                                                state={currentLocation.admin1}
                                                country={
                                                    currentLocation.country
                                                }
                                                icon={icon}
                                            />
                                            {weatherData.daily && (
                                                <DailyWeatherWrapper
                                                    dailyInfo={dailyInfo}
                                                />
                                            )}
                                        </div>
                                        <div className="basis-1/3 shrink-0">
                                            {Object.keys(weatherData.hourly)
                                                .length > 0 && (
                                                <HourWeatherWrapper
                                                    hourlyWeather={
                                                        weatherData.hourly
                                                    }
                                                    iconSetup={iconSetup}
                                                    days={days}
                                                />
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </PptUnitProvider>
                    </WindUnitProvider>
                </TempUnitProvider>
            </ThemeUnitProvider>
        </>
    );
}

export default App;
