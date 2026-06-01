export default function SearchItem({
    name,
    state,
    country,
    locationData,
    setLocation,
    setInput,
}) {
    return (
        <div
            onClick={() => {
                setLocation(locationData);
                setInput(name);
            }}
            className="border border-transparent hover:border-gray-500 rounded-lg w-full h-fit flex flex-col px-0 py-2 justify-center items-start hover:cursor-pointer hover:bg-neutral700 transition duration-150">
            <div className="px-2">
                <h3 className="text-preset-5 text-white">
                    {name}
                    {state && state !== name && state !== country
                        ? `, ${state}`
                        : ""}
                    {country && country !== name ? `, ${country}` : ""}
                </h3>
            </div>
        </div>
    );
}
