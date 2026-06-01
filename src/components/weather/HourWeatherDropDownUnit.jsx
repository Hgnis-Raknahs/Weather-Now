export default function HourWeatherDropDownUnit({
    day,
    setCurrentDay,
    currentDay,
}) {
    return (
        <div
            className={`px-2 py-6 rounded-lg w-full h-9.75 text-left flex items-center 
            justify-start text-preset-7 text-white ${day === currentDay ? "bg-neutral600" : "hover:bg-neutral700"} cursor-pointer`}
            onClick={() => {
                setCurrentDay(day);
            }}>
            {day}
        </div>
    );
}
