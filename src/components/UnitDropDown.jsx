import usePptUnit from "../context/pptUnit";
import useTempUnit from "../context/tempUnit";
import useWindUnit from "../context/windUnit";
import UnitDropDownItem from "./UnitDropDownItem";

export default function UnitDropDown({
    showUnitDropDown,
    isImperial,
    setIsImperial,
}) {
    const { tempUnit, changeTempUnit } = useTempUnit();

    const { windUnit, changeWindUnit } = useWindUnit();

    const { pptUnit, changePptUnit } = usePptUnit();

    // todo: optimize handleIsImperial function
    const handleIsImperial = () => {
        setIsImperial(!isImperial);

        if (isImperial) {
            if (tempUnit) {
                changeTempUnit();
            }
            if (windUnit) {
                changeWindUnit();
            }
            if (pptUnit) {
                changePptUnit();
            }
        } else {
            if (!tempUnit) {
                changeTempUnit();
            }
            if (!windUnit) {
                changeWindUnit();
            }
            if (!pptUnit) {
                changePptUnit();
            }
        }
    };

    return (
        <div
            className={`absolute right-0 top-13 z-99 bg-neutral800 min-w-53 w-full h-fit rounded-xl border border-neutral600 text-left px-2 py-3 ${showUnitDropDown ? "opacity-100" : "opacity-0 pointer-events-none"} transition duration-300`}>
            <header
                className="mb-0 md:hover:bg-neutral600 px-2 py-3 rounded-lg w-full hover:cursor-pointer flex items-center bg-neutral600 md:bg-transparent"
                onClick={handleIsImperial}>
                <h2 className="text-preset-7 text-white">
                    Switch to&nbsp;
                    {isImperial ? "Imperial" : "Metric"}
                </h2>
            </header>

            <section className="temp border-b border-b-neutral600 py-2">
                <h4 className="text-preset-8 text-neutral300 mb-1">
                    Temperature
                </h4>
                <UnitDropDownItem
                    item1name={"Celsius (°C)"}
                    item2name={"Fahrenheit (°F)"}
                    unitState={tempUnit}
                    onUnitChange={changeTempUnit}
                />
            </section>

            <section className="wind border-b border-b-neutral600 py-2">
                <h4 className="text-preset-8 text-neutral300 mb-1">
                    Wind Speed
                </h4>
                <UnitDropDownItem
                    item1name={"km/h"}
                    item2name={"mph"}
                    unitState={windUnit}
                    onUnitChange={changeWindUnit}
                />
            </section>
            <section className="precipitation py-2">
                <h4 className="text-preset-8 text-neutral300 mb-1">
                    Precipitation
                </h4>
                <UnitDropDownItem
                    item1name={"Millimeters (mm)"}
                    item2name={"Inches (in)"}
                    unitState={pptUnit}
                    onUnitChange={changePptUnit}
                />
            </section>
        </div>
    );
}
