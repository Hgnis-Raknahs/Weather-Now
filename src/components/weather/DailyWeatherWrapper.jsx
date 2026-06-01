import DailyWeather from "./DailyWeather";

// temperature_2m_max
// :
// Float32Array(7) [92.12089538574219, 87.53089904785156, 88.16090393066406, 91.31089782714844, 87.08090209960938, 91.31089782714844, 90.3208999633789, buffer: ArrayBuffer(2000), byteLength: 28, byteOffset: 464, length: 7, Symbol(Symbol.toStringTag): 'Float32Array']
// temperature_2m_min
// :
// Float32Array(7) [69.89089965820312, 67.91090393066406, 66.20089721679688, 70.79090118408203, 74.21089935302734, 72.7708969116211, 69.89089965820312, buffer: ArrayBuffer(2000), byteLength: 28, byteOffset: 396, length: 7, Symbol(Symbol.toStringTag): 'Float32Array']
// time
// :
// (7) [Thu Mar 26 2026 05:30:00 GMT+0530 (India Standard Time), Fri Mar 27 2026 05:30:00 GMT+0530 (India Standard Time), Sat Mar 28 2026 05:30:00 GMT+0530 (India Standard Time), Sun Mar 29 2026 05:30:00 GMT+0530 (India Standard Time), Mon Mar 30 2026 05:30:00 GMT+0530 (India Standard Time), Tue Mar 31 2026 05:30:00 GMT+0530 (India Standard Time), Wed Apr 01 2026 05:30:00 GMT+0530 (India Standard Time)]
// weather_code
// :
// Float32Array(7) [61, 80, 3, 3, 80, 3, 3, buffer: ArrayBuffer(2000), byt

export default function DailyWeatherWrapper({ dailyInfo }) {
    return (
        <div className="flex flex-col lg:justify-end gap-4 h-full lg:pb-0">
            <div>
                <h3 className="text-preset-5 text-black dark:text-white duration-1500">
                    Daily forecast
                </h3>
            </div>
            <div className="grid grid-cols-3 gap-4 md:flex">
                {dailyInfo.map((info) => {
                    return (
                        <div key={info.id}>
                            <DailyWeather info={info} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
