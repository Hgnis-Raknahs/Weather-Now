export default function HourWeather({ data, icon, tUnit }) {
    const { hour, period, temp } = data;
    return (
        <div className=" bg-neutral700 border-neutral600 border w-full flex items-center justify-between py-2 px-4 rounded-lg">
            <div className="flex items-center gap-2">
                <img
                    className="size-10"
                    src={icon.icon}
                    alt={icon.weather}
                    title={icon.weather}
                    loading="lazy"
                />
                {/* Time */}
                <p className="text-preset-5-medium text-white">
                    {hour}&nbsp;{period}
                </p>
            </div>
            <div>
                {/* Temp */}
                <p className="text-preset-7 text-white">
                    {temp}°{tUnit ? "C" : "F"}
                </p>
            </div>
        </div>
    );
}
