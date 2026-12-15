"use client";

import { MenuItem } from "@/types/menu";
import { createContext, useContext, useState } from "react";

interface BoxValue {
      items: MenuItem[];
      addItem: (item: MenuItem) => void;
}

// the default: what a component reads if it is NOT inside a provider
const BoxContext = createContext<BoxValue | undefined>(undefined);


interface BoxProviderProps {
    children: React.ReactNode;
}



export const BoxProvider = ({children}: BoxProviderProps) => {
        const [items, setItems] = useState<MenuItem[]>([]);


        const addItem = (item: MenuItem) => {
            setItems([...items, item]);
        }

        return (
            <BoxContext.Provider value={{items, addItem}}>
                {children}
            </BoxContext.Provider>
        )
}



export const useBox = () => {
    const value = useContext(BoxContext);


    if(value === undefined) {
        throw new Error("useBox has to be called inside a BoxProvider");
    }

    return value;
}