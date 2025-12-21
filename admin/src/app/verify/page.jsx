"use client"
import React, { useState } from 'react'
import { Button } from '@mui/material';
import Link from 'next/link';
import { GoArrowLeft } from "react-icons/go";
import OtpBox from '@/components/OtpBox';

const Login = () => {

    const [otp, setOtp] = useState("");

    const handleChangeOTP = (value) => {
        setOtp(value)
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        alert(otp);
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
                        <span className='font-[16px]'>OTP send to <span className='text-primary font-bold'>info@amitkumardev.tech</span></span>
                    </div>

                    <div className='flex items-center justify-center my-6'>
                        <OtpBox length={6} onChange={handleChangeOTP} />
                    </div>


                    <div className='my-4 w-full relative'>
                        <Button type='submit' className='w-full btn-g !py-4 !text-[16px] '>Verify</Button>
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
