"use client"
import { useState } from "react"
import { MyContext } from "./ThemeProvider"
import toast from "react-hot-toast";

const ThemeProvider = ({ children }) => {

    const [isOpenAddressBox, setIsOpenAddressBox] = useState(false);

    const isOpenAddressPannel = () => {
        setIsOpenAddressBox(!isOpenAddressBox)
    }

    const alertBox = (type, msg) => {
        if (type === 'success') {
            toast.success(msg)
        } else {
            toast.error(msg)
        }
    }

    const values = {
        setIsOpenAddressBox,
        isOpenAddressBox,
        isOpenAddressPannel,
        alertBox
    }

    return (
        <MyContext.Provider value={values}>
            {children}
        </MyContext.Provider>
    )
}

export default ThemeProvider;