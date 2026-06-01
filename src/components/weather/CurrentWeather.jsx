import usePptUnit from "../../context/pptUnit";
import useTempUnit from "../../context/tempUnit";
import useWindUnit from "../../context/windUnit";

function CurrentWeather({
    weatherDataCurrent,
    location,
    state,
    country,
    icon,
}) {
    const {
        apparent_temperature,
        precipitation,
        relative_humidity_2m,
        temperature_2m,
        time,
        wind_direction_10m,
        wind_speed_10m,
        surface_pressure,
    } = weatherDataCurrent;
    const { tempUnit } = useTempUnit();
    const { windUnit } = useWindUnit();
    const { pptUnit } = usePptUnit();
    const tUnit = tempUnit ? "C" : "F";
    const wUnit = windUnit ? "km/h" : "mph";
    const pUnit = pptUnit ? "mm" : "inch";
    const dateObj = new Date(time);
    const day = dateObj.toLocaleDateString("en", { weekday: "long" });
    const date = dateObj.getDate();
    const month = dateObj.toLocaleDateString("en", { month: "long" });
    const year = dateObj.getFullYear();

    // function to calculate wind direction
    function direction(degree) {
        const d = degree;
        if (d >= 348.75 || d < 11.25) {
            return "N";
        } else if (d >= 11.25 && d < 33.75) {
            return "NNE";
        } else if (d >= 33.75 && d < 56.25) {
            return "NE";
        } else if (d >= 56.25 && d < 78.75) {
            return "ENE";
        } else if (d >= 78.75 && d < 101.25) {
            return "E";
        } else if (d >= 101.25 && d < 123.75) {
            return "ESE";
        } else if (d >= 123.75 && d < 146.25) {
            return "SE";
        } else if (d >= 146.25 && d < 168.75) {
            return "SSE";
        } else if (d >= 168.75 && d < 191.25) {
            return "S";
        } else if (d >= 191.25 && d < 213.75) {
            return "SSW";
        } else if (d >= 213.75 && d < 236.25) {
            return "SW";
        } else if (d >= 236.25 && d < 258.75) {
            return "WSW";
        } else if (d >= 258.75 && d < 281.25) {
            return "W";
        } else if (d >= 281.25 && d < 303.75) {
            return "WNW";
        } else if (d >= 303.75 && d < 326.25) {
            return "NW";
        } else if (d >= 326.25 && d < 348.75) {
            return "NNW";
        } else {
            return null;
        }
    }
    const windDirection = direction(wind_direction_10m);
    return (
        <section className="flex flex-col gap-5">
            <div
                className={`w-full h-71.5 bg-slate-500 overflow-hidden rounded-[20px] px-6 py-4 flex flex-col items-center justify-between
                bg-[url(images/bg-today-small.svg)] md:bg-[url(images/bg-today-large.svg)]
                lg:bg-[url(images/bg-today-large.svg)] bg-no-repeat bg-cover bg-center md:flex-row `}>
                <div className="w-full sm:w-6/12 flex gap-2 md:gap-1 flex-col items-center md:items-start md:mr-auto">
                    <h3 className="location text-preset-4 text-white text-center md:text-left">
                        {`${location ?? ""}${state && state !== location && state !== country ? `, ${state}` : ""}${country && country !== location ? `, ${country}` : ""}`}
                    </h3>
                    <p className="date text-preset-6 text-white/60">
                        {`${day}, ${month} ${date}, ${year}`}
                    </p>
                    <p className="date text-preset-6 text-white/60">
                        {icon.weather}
                    </p>
                </div>
                <div className="w-full sm:w-6/12 tempInfo flex items-center justify-center md:justify-end md:ml-auto">
                    <img
                        className="size-30 lg:size-28 xl:size-35"
                        src={icon.icon}
                        alt={icon.weather}
                        loading="lazy"
                    />
                    <p className="temp text-preset-1 text-white w-fit">
                        {temperature_2m || temperature_2m === 0
                            ? `${temperature_2m.toFixed(0)}°${tUnit}`
                            : "NA"}
                    </p>
                </div>
            </div>
            {/* Weather Squares */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-2 xl:gap-4 text-white">
                <div className="rounded-xl p-5 flex flex-col gap-6 bg-neutral800 border-neutral600 border">
                    <h3 className="text-preset-6">Feels Like</h3>
                    <p className="text-preset-3">
                        {apparent_temperature || apparent_temperature === 0
                            ? `${apparent_temperature.toFixed(0)}°${tUnit}`
                            : "NA"}
                    </p>
                </div>
                <div className="rounded-xl p-5 flex flex-col gap-6 bg-neutral800 border-neutral600 border">
                    <h3 className="text-preset-6 ">Humidity</h3>
                    <p className="text-preset-3">
                        {relative_humidity_2m || relative_humidity_2m === 0
                            ? `${relative_humidity_2m.toFixed(2)} %`
                            : "NA"}
                    </p>
                </div>
                <div className="rounded-xl p-5 flex flex-col gap-6 bg-neutral800 border-neutral600 border">
                    <div className="inline-flex justify-between items-center">
                        <h3 className="text-preset-6">Wind</h3>
                        <span
                            className="px-2.5 bg-amber-400 dark:bg-indigo-600 text-black dark:text-white rounded-xl text-base font-semibold duration-1000"
                            title="Wind direction">
                            {windDirection}
                        </span>
                    </div>
                    <div className="flex gap-3 text-preset-5 font-normal!">
                        <p className="text-preset-3">
                            {wind_speed_10m || wind_speed_10m === 0
                                ? `${wind_speed_10m.toFixed(2)} ${wUnit}`
                                : "NA"}
                        </p>
                    </div>
                </div>
                <div className="rounded-xl p-5 flex flex-col gap-6 bg-neutral800 border-neutral600 border">
                    <h3 className="text-preset-6 ">Precipitation</h3>
                    <div className="flex items-center gap-4">
                        <p className="text-preset-3">
                            {precipitation || precipitation === 0
                                ? `${precipitation.toFixed(0)} ${pUnit}`
                                : "NA"}
                        </p>
                    </div>
                </div>
                <div className="rounded-xl p-5 flex flex-col gap-6 bg-neutral800 border-neutral600 border">
                    <h3 className="text-preset-6 ">Pressure</h3>
                    <div className="flex items-center gap-4">
                        <p className="text-preset-3">
                            {surface_pressure || surface_pressure === 0
                                ? `${surface_pressure.toFixed(2)} hPa`
                                : "NA"}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CurrentWeather;
