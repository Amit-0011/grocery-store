"use client"
import React, { useContext, useState } from 'react'
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Button } from '@mui/material';
import Link from 'next/link';
import { FcGoogle } from "react-icons/fc";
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
        <section className='py-20 w-full bg-gray-100 flex items-center justify-center relative overflow-hidden'>
            <div className='container'>

                <div className='bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto'>
                    <div className='text-center'>
                        <img src={"/forgot-password.png"} alt="image" className='m-auto' />
                        <h1 className='text-center text-[20px] font-[500] text-gray-800 mb-6 mt-5'>Forgot Password?</h1>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className='my-4 w-full'>
                            <TextField id="emailField" label="Email" variant="outlined" className='w-full' type='email' name='email' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.email} />
                        </div>




                        <div className='my-4 w-full relative'>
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

            <div className='circle1 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -bottom-[100px] -left-[15%]'></div>

            <div className='circle2 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -top-[100px] -right-[15%]'></div>

        </section>
    )
}

export default ForgotPassword