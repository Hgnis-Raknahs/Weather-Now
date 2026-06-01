import SearchItem from "./SearchItem";

export default function SearchDrawer({ searchItems, setLocation, setInput }) {
    return (
        <div
            className={`absolute bg-neutral800 border-neutral600 border ${searchItems.length < 5 ? "h-fit" : "h-60 overflow-y-scroll"} 
            px-2 py-2 items-center w-full lg:max-w-131.5 mt-2 rounded-xl flex flex-col gap-1 top-14 left-0 z-10
            [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:my-2
            [&::-webkit-scrollbar-track]:cursor-pointer
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:rounded
            [&::-webkit-scrollbar-thumb]:bg-neutral300
            [&::-webkit-scrollbar-thumb:hover]:cursor-pointer`}>
            {searchItems.map((item) => (
                <SearchItem
                    key={item.id}
                    name={item.name}
                    state={item.admin1}
                    country={item.country}
                    locationData={item}
                    setLocation={setLocation}
                    setInput={setInput}
                />
            ))}
        </div>
    );
}
