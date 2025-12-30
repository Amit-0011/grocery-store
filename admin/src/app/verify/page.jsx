"use client"
import React, { useContext, useEffect, useState } from 'react'
import { Button } from '@mui/material';
import Link from 'next/link';
import { GoArrowLeft } from "react-icons/go";
import OtpBox from '@/components/OtpBox';

import Cookies from 'js-cookie';
import CircularProgress from '@mui/material/CircularProgress';

import { useRouter } from 'next/navigation';
import { postData } from '@/utils/api';
import { MyContext } from '@/context/ThemeProvider';

const Login = () => {

    const [otp, setOtp] = useState("");

    // const handleChangeOTP = (value) => {
    //     setOtp(value)
    // }

    // const handleSubmit = (e) =>{
    //     e.preventDefault();
    //     alert(otp);
    // }

    const [isLoading, setIsLoading] = useState(false);

    const [timeLeft, setTimeLeft] = useState(120) // 2 minutes (120 sec)
    const [expired, setExpired] = useState(false)

    const context = useContext(MyContext)

    const router = useRouter();

    const handleChangeOTP = (value) => {
        setOtp(value)
    }

    useEffect(() => {
        if (timeLeft === 0) {
            setExpired(true);
            return;
        }
        const timer = setTimeout(() => {
            setTimeLeft(timeLeft - 1);
        }, 1000)

        return () => clearTimeout(timer);
    }, [timeLeft]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true)

        const actionType = Cookies.get('actionType');
        if (actionType === "verifyEmail") {
            postData("/api/user/verifyEmail", {
                email: Cookies.get('userEmail'),
                otp: otp
            }).then((res) => {
                if (res?.error === false) {
                    setIsLoading(false)
                    context.alertBox("success", res?.message)
                    Cookies.remove("userEmail")
                    Cookies.remove("actionType")
                    router.push("/login");
                } else {
                    context.alertBox("error", res?.message)
                    setIsLoading(false)

                }
            })
        }

        if (actionType === "forgot-password") {
            postData("/api/user/verify-forgot-password-otp", {
                email: Cookies.get('userEmail'),
                otp: otp
            }).then((res) => {
                if (res?.error === false) {
                    setIsLoading(false)
                    context.alertBox("success", res?.message)
                    router.push("/forgot-password/change-password");
                } else {
                    context.alertBox("error", res?.message)
                    setIsLoading(false)

                }
            })
        }

    }

    const resendOTP = () => {
        postData("/api/user/resend-otp", {
            email: Cookies.get('userEmail')
        }).then((res) => {
            if (res?.error === false) {
                context.alertBox("success", res?.message)
                setTimeLeft(120); // reset to 2 min
                setExpired(false);
                setOtp("");
            } else {
                context.alertBox("error", res?.message)
            }
        })
    }


    return (
        <section className='w-full fixed top-0 left-0 z-100 bg-white '>
            <img src={"/background.png"} alt="background" className='w-full h-fit object-cover opacity-5' />

            <div className='w-full fixed top-0 left-0 py-3'>
                <div className='w-[90%] m-auto flex items-center justify-between'>
                    <img src={"/logo.png"} alt="logo" />

                    <div className='flex items-center gap-3'>
                        <Link href={"/login"}>
                            <Button className='bg-gray-100! px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-[500]!'>SIGN IN</Button>
                        </Link>
                        <Link href={"/register"}>
                            <Button className='px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-[500]!'>SIGN UP</Button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className='absolute top-0 left-[20%] z-50 w-[60%] h-fit py-[100px]'>
                <form onSubmit={handleSubmit} className='bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto'>
                    <div className='text-center'>
                        <img src={"/verifyImage.png"} alt="image" className='m-auto w-[80px]' />
                        <h1 className='text-center text-[20px] font-[500] text-gray-800 mt-3'>Verify OTP</h1>
                        {/* <span className='font-[16px]'>OTP send to <span className='text-primary font-bold'>info@amitkumardev.tech</span></span> */}
                        <span className='font-[16px]'>OTP send to <span className='text-primary font-bold'>{Cookies.get('userEmail')}</span></span>
                    </div>

                    <div className='flex items-center justify-center my-6'>
                        <OtpBox length={6} onChange={handleChangeOTP} />
                    </div>

                    <div className='flex'>
                        {
                            expired ? <span className='text-primary font-bold text-[15px] ml-auto cursor-pointer' onClick={resendOTP}>
                                Resend otp</span> :
                                <>
                                    <b className='ml-auto'>
                                        {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                                        {String(timeLeft % 60).padStart(2, "0")}
                                    </b>
                                </>

                        }


                    </div>


                    <div className='my-4 w-full relative'>
                        {/* <Button type='submit' className='w-full btn-g !py-4 !text-[16px] '>Verify</Button> */}

                        <Button type='submit' className='w-full btn-g !py-4 !text-[16px] '>
                            {
                                isLoading === true ? <CircularProgress /> : 'Verify'
                            }
                        </Button>
                    </div>

                    <div className='text-center flex'>
                        <Link href={"/login"} className='text-center text-[15px] text-primary hover:text-secondary font-[600] flex items-center m-auto gap-1'>
                            <GoArrowLeft size={20} />Back to login
                        </Link>
                    </div>

                </form>

            </div>

        </section>
    )
}

export default Login
