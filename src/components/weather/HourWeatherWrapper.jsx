import { useRef, useState, useEffect } from "react";
import DownArrow from "/images/icon-dropdown.svg";
import HourWeatherDropDown from "./HourWeatherDropDown";
import HourWeather from "./HourWeather";
import useTempUnit from "../../context/tempUnit";
import { ChevronDown } from "lucide-react";

export default function HourWeatherWrapper({ hourlyWeather, iconSetup, days }) {
    const hours = [
        12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9,
        10, 11,
    ];

    const startDay = hourlyWeather.time[0];
    // console.log(startDay);
    const dateObj = new Date(startDay);
    const day = dateObj.toLocaleDateString("en", { weekday: "long" });

    const hourData = {};
    let count = 0;
    for (let i = 0; i < 7; i++) {
        hourData[days[i]] = [];
        for (let j = 0; j <= 23; j++) {
            hourData[days[i]].push({
                id: count,
                hour: hours[j],
                period: j < 12 ? "AM" : "PM",
                temp: hourlyWeather.temperature_2m[count].toFixed(0),
                status: hourlyWeather.weather_code[count],
            });
            count++;
        }
    }

    const [currentDay, setCurrentDay] = useState(day);
    const [hourDropDown, setHourDropDown] = useState(false);
    const dropDownMenuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            // Check if the click occurred outside the referenced menu element
            if (
                dropDownMenuRef.current &&
                !dropDownMenuRef.current.contains(e.target)
            ) {
                setHourDropDown(false);
            }
        };

        if (hourDropDown) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        // Cleanup the event listener on unmount or when menu closes
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [hourDropDown]);

    // console.log(hourData);

    // console.log(currentDay);
    // console.log(hourDropDown);

    const { tempUnit } = useTempUnit();

    return (
        <div className="relative w-full flex flex-col gap-4 bg-neutral800 h-fit rounded-[20px] ">
            <section className="flex items-center justify-between mx-6 mt-6">
                <h3 className="text-preset-5 text-white">Hourly forecast</h3>
                <button
                    ref={dropDownMenuRef}
                    onClick={() => setHourDropDown(!hourDropDown)}
                    className="bg-neutral600 px-4 py-2 text-preset-7 rounded-lg text-white flex items-center justify-between gap-3 cursor-pointer">
                    <h3>{currentDay}</h3>
                    <ChevronDown
                        className={`size-5 select-none ${hourDropDown ? "rotate-180" : "rotate-0"} transition duration-250`}
                    />
                    {hourDropDown ? (
                        <HourWeatherDropDown
                            hourDropDown={hourDropDown}
                            days={days}
                            currentDay={currentDay}
                            setCurrentDay={setCurrentDay}
                        />
                    ) : (
                        ""
                    )}
                </button>
            </section>
            <section
                className="flex flex-col pr-4 gap-4 h-176 ml-6 mb-6 overflow-y-scroll
            [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:cursor-pointer
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:rounded
            [&::-webkit-scrollbar-thumb:hover]:bg-neutral300
            [&::-webkit-scrollbar-thumb:hover]:cursor-pointer
            [&::-webkit-scrollbar-thumb]:bg-gray-500">
                {hourData[currentDay].map((data) => (
                    <HourWeather
                        data={data}
                        key={data.id}
                        icon={iconSetup[data.status]}
                        tUnit={tempUnit}
                    />
                ))}
            </section>
        </div>
    );
}

// dark: [&:: -webkit - scrollbar - track]: bg - neutral - 700
// dark: [&:: -webkit - scrollbar - thumb]: bg - neutral - 500
