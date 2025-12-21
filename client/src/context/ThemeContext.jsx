"use client"
import { useState } from "react"
import { MyContext } from "./ThemeProvider"

const ThemeProvider = ({ children }) => {

    const [isOpenAddressBox, setIsOpenAddressBox] = useState(false);

    const isOpenAddressPannel = () => {
        setIsOpenAddressBox(!isOpenAddressBox)
    }

    const values = {
        setIsOpenAddressBox,
        isOpenAddressBox,
        isOpenAddressPannel
    }

    return (
        <MyContext.Provider value={values}>
            {children}
        </MyContext.Provider>
    )
}

export default ThemeProvider;