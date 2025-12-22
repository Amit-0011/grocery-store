"use client"
import React, { useContext, useEffect, useState } from 'react'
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

const ChangePassword = () => {

    const [isShowPassword, setIsShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false);

    const [formFields, setFormFields] = useState({
        email: Cookies.get('userEmail'),
        newPassword: "",
        confirmPassword: ""
    })

    const context = useContext(MyContext);

    const router = useRouter();

    useEffect(() => {
        Cookies.remove('actionType');
    }, [])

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

        if (formFields.newPassword == "") {
            context?.alertBox("error", "Please enter your new password")
            setIsLoading(false)
            return false
        }

        if (formFields.confirmPassword == "") {
            context?.alertBox("error", "Please enter your confirm password")
            setIsLoading(false)
            return false
        }

        postData("/api/user/forgot-password/change-password", formFields).then((res) => {
            if (res?.error !== true) {
                setTimeout(() => {
                    setIsLoading(false);
                    context?.alertBox("success", res?.message);
                    Cookies.remove('userEmail');
                    router.push("/login")
                }, 1000)
            } else {
                context?.alertBox("error", res?.message);
                setIsLoading(false)
            }
        });

    }


    return (
        <section className='py-20 w-full bg-gray-100 flex items-center justify-center relative overflow-hidden'>
            <div className='container'>

                <div className='bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto'>
                    <div className='text-center'>
                        <img src={"/forgot-password.png"} alt="image" className='m-auto' />
                        <h1 className='text-center text-[20px] font-[500] text-gray-800 mb-6 mt-5'>Change Password</h1>
                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* <div className='my-4 w-full'>
                            <TextField id="newPassword" label="New Password" variant="outlined" className='w-full' type={`${isShowPassword === true ? 'text' : 'password'}`} name='newPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.newPassword} />
                        </div> */}

                        <div className='my-4 w-full relative'>
                            <TextField id="newPassword" label="New Password" variant="outlined" className='w-full' type={`${isShowPassword === true ? 'text' : 'password'}`} name='newPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.newPassword} />

                            <IconButton aria-label="password" size="large" className='!absolute top-[5px] right-[5px] z-50' onClick={() => setIsShowPassword(!isShowPassword)}>
                                {
                                    isShowPassword === true ?
                                        <FaEye size={20} />
                                        : <FaEyeSlash size={20} />
                                }
                            </IconButton>
                        </div>

                        {/* <div className='my-4 w-full'>
                            <TextField id="confirmPassword" label="Confirm Password" variant="outlined" className='w-full' type='text' name='confirmPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.confirmPassword} />
                        </div> */}

                        <div className='my-4 w-full relative'>
                            <TextField id="confirmPassword" label="Confirm Password" variant="outlined" className='w-full' type={`${isShowPassword === true ? 'text' : 'password'}`} name='confirmPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.confirmPassword} />

                            <IconButton aria-label="password" size="large" className='!absolute top-[5px] right-[5px] z-50' onClick={() => setIsShowPassword(!isShowPassword)}>
                                {
                                    isShowPassword === true ?
                                        <FaEye size={20} />
                                        : <FaEyeSlash size={20} />
                                }
                            </IconButton>
                        </div>





                        <div className='my-4 w-full relative'>
                            <Button type='submit' className='w-full btn-g !py-4 !text-[16px] ' disabled={!validateValue}>
                                {
                                    isLoading === true ? <CircularProgress /> : 'Submit'
                                }
                            </Button>
                        </div>
                    </form>


                </div>
            </div>

            <div className='circle1 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -bottom-[100px] -left-[15%]'></div>

            <div className='circle2 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -top-[100px] -right-[15%]'></div>

        </section>
    )
}

export default ChangePassword
