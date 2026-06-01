import { createContext, useContext } from "react";

const TempUnitContext = createContext({
    tempUnit: false,
    changeTempUnit: () => { }
})

export const TempUnitProvider = TempUnitContext.Provider

export default function useTempUnit() {
    return useContext(TempUnitContext)
}