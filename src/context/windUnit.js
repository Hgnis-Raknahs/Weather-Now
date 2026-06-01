import { createContext, useContext } from "react";

const WindUnitContext = createContext({
    windUnit: false,
    changeWindUnit: () => { },
})

export const WindUnitProvider = WindUnitContext.Provider

export default function useWindUnit() {
    return useContext(WindUnitContext)
}