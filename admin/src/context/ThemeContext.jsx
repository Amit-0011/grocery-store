"use client"
import { useEffect, useState } from "react"
import { MyContext } from "./ThemeProvider"
import toast, { Toaster } from "react-hot-toast";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

const ThemeProvider = ({ children }) => {

    const [isOpenAddressBox, setIsOpenAddressBox] = useState(false);
    const [isLogin, setIsLogin] = useState(false)
    const [user, setUser] = useState({
        email: "",
        name: ""
    })

    const router = useRouter();

    useEffect(() => {
        const token = Cookies.get("accessToken")
        if (token !== undefined && token !== null && token !== "") {
            Cookies.remove("actionType")
            setIsLogin(true)
            setUser({ 
                name: Cookies.get("userName"),
                email: Cookies.get("userEmail"),
            });
            router.push("/");
        }
    }, [isLogin])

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
        alertBox,
        setIsLogin,
        isLogin,
        setUser,
        user
    }

    return (
        <MyContext.Provider value={values}>
            {children}
            <Toaster />
        </MyContext.Provider>
    )
}

export default ThemeProvider;