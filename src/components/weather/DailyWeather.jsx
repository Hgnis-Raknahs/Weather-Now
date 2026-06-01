export default function DailyWeather({ info }) {
    return (
        <div className="flex flex-col items-center justify-center px-2.5 py-4 bg-neutral800 rounded-xl border-neutral600 border max-h-fit h-full md:max-h[165px]">
            <div
                className="Day h-fit text-preset-6 text-white"
                title={info.fullDayName}>
                {info.day}
            </div>
            <div className="WeatherImage ">
                <img
                    src={info.icon.icon}
                    alt={info.icon.weather}
                    title={info.icon.weather}
                    loading="lazy"
                />
            </div>
            <div className="HighLow w-full text-preset-7 text-white items-center justify-between flex gap-2 ">
                <div
                    className="High"
                    title="Max Temperature">
                    {info.max}°
                </div>
                <div
                    className="Low"
                    title="Min Temperature">
                    {info.min}°
                </div>
            </div>
        </div>
    );
}
