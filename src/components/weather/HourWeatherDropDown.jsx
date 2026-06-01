import HourWeatherDropDownUnit from "./HourWeatherDropDownUnit";

export default function HourWeatherDropDown({
    hourDropDown,
    days,
    setCurrentDay,
    currentDay,
}) {
    return (
        <div
            className={`absolute right-6 top-18 rounded-xl h-fit max-w-53.5 w-full bg-neutral800 border border-neutral600
            flex flex-col gap-3 p-2 ${hourDropDown ? "opacity-100" : "opacity-0 pointer-events-none"} transition duration-300`}>
            {days.map((day, idx) => (
                <HourWeatherDropDownUnit
                    day={day}
                    currentDay={currentDay}
                    setCurrentDay={setCurrentDay}
                    key={idx}
                />
            ))}
        </div>
    );
}
