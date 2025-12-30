"use client"
import { Button, IconButton } from '@mui/material'
import Link from 'next/link'
import React, { useContext, useEffect, useState } from 'react'
import { FcGoogle } from "react-icons/fc";
import Checkbox from '@mui/material/Checkbox';
const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

import { useRouter } from 'next/navigation';
import { MyContext } from '@/context/ThemeProvider';
import Cookies from 'js-cookie';
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '@/utils/api';

import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { firebaseApp } from '@/firebase';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();


const Login = () => {

    const [isShowPassword, setIsShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false);

    const [formFields, setFormFields] = useState({
        email: "",
        password: ""
    })

    const context = useContext(MyContext);

    const router = useRouter();

    useEffect(() => {
        const token = Cookies.get("accessToken")
        if (token !== undefined && token !== null && token !== "") {
            router.push("/");
        }

        Cookies.remove("actionType")
    }, []);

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

        if (formFields.password == "") {
            context?.alertBox("error", "Please enter your password")
            setIsLoading(false)
            return false
        }

        postData("/api/user/login", formFields).then((res) => {
            if (res?.error !== true) {
                setIsLoading(false);
                context?.alertBox("success", res?.message);
                Cookies.set('accessToken', res?.data?.accessToken);
                Cookies.set('refreshToken', res?.data?.refreshToken);
                Cookies.set('userName', res?.data?.userName);
                Cookies.set('userEmail', res?.data?.userEmail);

                setFormFields({
                    email: "",
                    password: ""
                });

                context.setIsLogin(true);
                router.push("/")

            } else {
                context?.alertBox("error", res?.message);
                setIsLoading(false)
            }

        });

    }

    const signInWithGoogle = () => {
        signInWithPopup(auth, googleProvider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                // The signed-in user info.
                const user = result.user;

                const fields = {
                    name: user?.providerData[0]?.displayName,
                    email: user?.providerData[0]?.email,
                    password: null,
                    avatar: user?.providerData[0]?.photoURL,
                    phone: user?.providerData[0]?.phoneNumber,
                    verify_Email: true,
                    signUpWithGoogle: true
                }

                postData("/api/user/authWithGoogle", fields).then((res) => {
                    if (res?.error !== true) {
                        setIsLoading(false);
                        context?.alertBox("success", res?.message);
                        Cookies.set('accessToken', res?.data?.accessToken);
                        Cookies.set('refreshToken', res?.data?.refreshToken);
                        Cookies.set('userName', res?.data?.userName);
                        Cookies.set('userEmail', res?.data?.userEmail);

                        setFormFields({
                            email: "",
                            password: ""
                        });

                        context.setIsLogin(true);
                        router.push("/")

                    } else {
                        context?.alertBox("error", res?.message);
                        setIsLoading(false)
                    }

                });

                // IdP data available using getAdditionalUserInfo(result)
                // ...
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                const credential = GoogleAuthProvider.credentialFromError(error);
                context?.alertBox("error", errorMessage);
                // ...
            });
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
                <h1 className='text-center text-[40px] font-extrabold w-[70%] m-auto'>Welcome Back! Sign in with your credentials.</h1>

                <div className='flex items-center justify-center py-3'>
                    <Button className='bg-gray-100! px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-bold! capitalize! gap-2'
                    onClick={signInWithGoogle}
                    >
                        Sign in with Google <FcGoogle size={20} /></Button>
                </div>

                <div className='w-full flex items-center justify-center gap-3 py-3'>
                    <span className='flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]'></span>
                    <span className='text-[10px] lg:text[14px] font-[500]'>Or, Sign in with your email</span>
                    <span className='flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]'></span>
                </div>

                <br />

                <form onSubmit={handleSubmit} className='w-[50%] m-auto'>
                    <div className='from-group mb-3 flex flex-col gap-1'>
                        <span className='text-[15px] text-gray-800'>Email</span>
                        <input type="text" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' name='email' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.email}  />
                    </div>

                    <div className='from-group mb-3 flex flex-col gap-1'>
                        <span className='text-[15px] text-gray-800'>Password</span>

                        <div className=' w-full relative'>
                            {/* <input type="password" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' /> */}
                            <input className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' name='password' type={`${isShowPassword === true ? 'text' : 'password'}`} onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.password} />

                            <IconButton aria-label="password" size="large" className='!absolute right-[5px]   z-50' onClick={() => setIsShowPassword(!isShowPassword)}>
                                {
                                    isShowPassword === true ?
                                        <FaEye size={20} />
                                        : <FaEyeSlash size={20} />
                                }
                            </IconButton>
                        </div>
                    </div>

                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-0 -ml-[10px]'>
                            <Checkbox {...label} defaultChecked size='small' />
                            <span className='text-[15px] text-gray-800'>Remenber Me</span>
                        </div>

                        <Link href={"/forgot-password"} className='text-primary font-bold text-[15px] hover:text-gray-800'>Forgot Password</Link>
                    </div>

                    <div className='flex items-center justify-between my-3'>
                        <span className='text-[15px] text-gray-800'>Don't have an account?</span>

                        <Link href={"/register"} className='text-primary font-bold text-[15px] hover:text-gray-800'>Sign up</Link>
                    </div>

                    {/* <Button className='btn-g px-7! w-full!'>SIGN IN</Button> */}

                    <Button type='submit' className='btn-g px-7! w-full! ' disabled={!validateValue}>
                                {
                                    isLoading === true ? <CircularProgress /> : 'SIGN IN'
                                }
                            </Button>

                </form>

            </div>

        </section>
    )
}

export default Login
