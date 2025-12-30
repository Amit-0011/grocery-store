"use client"
import React, { useContext, useState } from 'react'
import { Button } from '@mui/material';
import Link from 'next/link';
import TextField from '@mui/material/TextField';
import { GoArrowLeft } from "react-icons/go";
import { useRouter } from 'next/navigation';
import { MyContext } from '@/context/ThemeProvider';
import Cookies from 'js-cookie';
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '@/utils/api';

const ForgotPassword = () => {

    const [isLoading, setIsLoading] = useState(false);

    const [formFields, setFormFields] = useState({
        email: ""
    })

    const context = useContext(MyContext);

    const router = useRouter();

    const onChangeInput = (e) => {
        const { name, value } = e.target;
        setFormFields(() => {
            return {
                ...formFields,
                [name]: value
            }
        })
    }

    const validateValue = Object.values(formFields).every(el => el)

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsLoading(true);

        if (formFields.email == "") {
            context?.alertBox("error", "Please enter your email")
            setIsLoading(false)
            return false
        }

        Cookies.set('actionType', 'forgot-password')
        Cookies.set('userEmail', formFields.email)

        postData("/api/user/forgot-password", formFields).then((res) => {
            if (res?.error !== true) {
                context?.alertBox("success", res?.message);
                setIsLoading(false);
                router.push("/verify")
            } else {
                context?.alertBox("error", res?.message);
                setIsLoading(false)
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
                <div className='bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto'>
                    <div className='text-center'>
                        <img src={"/forgot-password.png"} alt="image" className='m-auto' />
                        <h1 className='text-center text-[20px] font-[500] text-gray-800 mb-6 mt-5'>Forgot Password?</h1>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className='my-4 w-full'>
                            {/* <TextField id="emailField" label="Email" variant="outlined" className='w-full' /> */}
                            <TextField id="emailField" label="Email" variant="outlined" className='w-full' type='email' name='email' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.email} />
                        </div>




                        <div className='my-4 w-full relative'>
                            {/* <Button className='w-full btn-g !py-4 !text-[16px] '>Submit</Button> */}
                            <Button type='submit' className='w-full btn-g !py-4 !text-[16px] ' disabled={!validateValue}>
                                {
                                    isLoading === true ? <CircularProgress /> : 'Submit'
                                }
                            </Button>
                        </div>

                    </form>

                    <div className='text-center flex'>
                        <Link href={"/login"} className='text-center text-[15px] mb-3 text-primary hover:text-secondary font-[600] flex items-center m-auto gap-1'>
                            <GoArrowLeft size={20} />Back to login
                        </Link>
                    </div>


                </div>

            </div>

        </section>
    )
}

export default ForgotPassword
