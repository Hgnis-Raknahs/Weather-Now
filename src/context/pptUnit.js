import { createContext, useContext } from "react";

const PptUnitContext = createContext({
    pptUnit: false,
    changePptUnit: () => { },
})

export const PptUnitProvider = PptUnitContext.Provider

export default function usePptUnit() {
    return useContext(PptUnitContext)
}