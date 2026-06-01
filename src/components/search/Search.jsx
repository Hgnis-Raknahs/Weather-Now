import { CircleX } from "lucide-react";
import SearchDrawer from "./SearchDrawer";
import SearchIcon from "/images/icon-search.svg";

export default function Search({
    currentLocation,
    userInput,
    setInput,
    searchItems,
    setSearchItems,
    setLocation,
}) {
    return (
        <div>
            <form
                className="flex flex-col justify-center items-center gap-4 md:flex-row"
                onSubmit={(e) => e.preventDefault()}>
                <div className="h-14 rounded-xl text-preset-5-medium text-neutral200 bg-neutral800 px-4 flex gap-4 items-center w-full lg:max-w-131.5 relative">
                    <img
                        src={SearchIcon}
                        alt="search icon"
                        loading="lazy"
                    />

                    {/* input field */}
                    <input
                        onChange={(e) => {
                            const value = e.target.value;
                            setInput(value);
                            setSearchItems([]);

                            // Instantly close the drawer if the input becomes too short or empty
                            if (value.trim().length <= 1) {
                                setSearchItems([]);
                            }
                            // setSearchItems([]);
                            // setInput(e.target.value);
                            // if (!e.target.value) {
                            //     setSearchItems([]);
                            // }
                        }}
                        className="h-full w-full bg-transparent text-neutral200 placeholder-neutral300 outline-none"
                        type="text"
                        value={userInput}
                        placeholder="Search for a place..."
                    />

                    {/* button to empty search bar */}
                    {userInput && (
                        <button
                            type="button" // Prevents form submission
                            onClick={() => {
                                setSearchItems([]); // Instantly clears results
                                setInput("");
                            }}
                            className="cursor-pointer focus:outline-none">
                            <CircleX className="size-7 stroke-red-500 hover:scale-110 duration-150" />
                        </button>
                    )}

                    {/* search in progress loader */}
                    {userInput.length > 1 &&
                        currentLocation.name !== userInput && (
                            <section
                                className="absolute bg-neutral800 border-neutral600 border p-4 items-center w-full lg:max-w-131.5 
                            mt-2 rounded-xl flex flex-row gap-4 top-15 left-0 z-10 duration-1000">
                                <svg
                                    className="size-5 animate-spin"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 16 16">
                                    <path
                                        fill="#fff"
                                        d="M9.25 1.5c0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25C6.75.812 7.281.25 8 .25c.688 0 1.25.563 1.25 1.25ZM8 13.25c.688 0 1.25.563 1.25 1.25 0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25 0-.688.531-1.25 1.25-1.25ZM15.75 8c0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25 0-.688.531-1.25 1.25-1.25.688 0 1.25.563 1.25 1.25Zm-13 0c0 .719-.563 1.25-1.25 1.25C.781 9.25.25 8.719.25 8c0-.688.531-1.25 1.25-1.25.688 0 1.25.563 1.25 1.25Zm.625-5.844c.719 0 1.25.563 1.25 1.25 0 .719-.531 1.25-1.25 1.25-.688 0-1.25-.531-1.25-1.25 0-.687.563-1.25 1.25-1.25Zm9.219 9.219c.687 0 1.25.531 1.25 1.25 0 .688-.563 1.25-1.25 1.25-.719 0-1.25-.563-1.25-1.25 0-.719.531-1.25 1.25-1.25Zm-9.219 0c.719 0 1.25.531 1.25 1.25 0 .688-.531 1.25-1.25 1.25-.688 0-1.25-.563-1.25-1.25 0-.719.563-1.25 1.25-1.25Z"
                                    />
                                </svg>
                                <span>Search in progress</span>
                            </section>
                        )}

                    {searchItems.length > 0 && (
                        <SearchDrawer
                            searchItems={searchItems}
                            setLocation={setLocation}
                            setInput={setInput}
                        />
                    )}
                </div>

                {/* search button */}
                <button
                    className="md:max-w-28.5 w-full h-14 rounded-xl text-preset-5-medium bg-blue500 text-white cursor-pointer active:bg-indigo-800 hover:outline-blue500 
                    hover:outline-3 outline-offset-3 active:outline-none">
                    Search
                </button>
            </form>
        </div>
    );
}
