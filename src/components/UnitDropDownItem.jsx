import { Check } from "lucide-react";

export default function UnitDropDownItem({
    item1name,
    item2name,
    unitState,
    onUnitChange,
}) {
    return (
        <div className="flex flex-col gap-1">
            <button
                onClick={() => {
                    onUnitChange();
                }}
                className={`px-1 pr-4 py-1 rounded-lg w-full hover:cursor-pointer hover:bg-neutral600 flex items-center justify-between 
                ${unitState && "bg-neutral600"}`}
                disabled={unitState}>
                <p className="text-preset-7 px-2 py-2 text-white">
                    {item1name}
                </p>
                <Check
                    className={`size-5 ${unitState ? "opacity-100" : "opacity-0"}`}
                />
            </button>
            <button
                onClick={() => {
                    onUnitChange();
                }}
                className={`px-1 pr-4 py-1  rounded-lg w-full hover:cursor-pointer hover:bg-neutral600 flex items-center justify-between
                ${!unitState && "bg-neutral600"}`}
                disabled={!unitState}>
                <p className="text-preset-7 px-2 py-2 text-white">
                    {item2name}
                </p>
                <Check
                    className={`size-5 ${unitState ? "opacity-0" : "opacity-100"}`}
                />
            </button>
        </div>
    );
}
