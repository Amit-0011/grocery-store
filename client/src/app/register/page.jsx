"use client"
import React, { useContext, useState } from 'react'
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Button } from '@mui/material';
import Link from 'next/link';
import { FcGoogle } from "react-icons/fc";
import { MyContext } from '@/context/ThemeProvider';
import Cookies from 'js-cookie';

import { useRouter } from 'next/navigation';
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '@/utils/api';

import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { firebaseApp } from '@/firebase';

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

const Register = () => {

    const [isShowPassword, setIsShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false);

    const [formFields, setFormFields] = useState({
        name: "",
        email: "",
        password: ""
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
        setIsLoading(true)
        // console.log(formFields);

        if (formFields.name == "") {
            context?.alertBox("error", "Please enter full name")
            setIsLoading(false)
            return false
        }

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

        postData("/api/user/register", formFields).then((res) => {
            if (res?.error !== true) {
                setIsLoading(false);
                context?.alertBox("success", res?.message);
                Cookies.set('userEmail', formFields.email);
                Cookies.set('actionType', 'verifyEmail');

                setFormFields({
                    name: "",
                    email: "",
                    password: ""
                })

                router.push("/verify")
            } else {
                context?.alertBox("error", res?.message);
                setIsLoading(false);
            }
        })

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
        <section className='py-8 w-full bg-gray-100 flex items-center justify-center relative overflow-hidden'>
            <div className='container'>
                <div className='bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto'>
                    <h1 className='text-center text-[20px] font-[500] text-gray-800 mb-6'>Register with a new account</h1>
                    <form onSubmit={handleSubmit}>
                        <div className='my-4 w-full'>
                            <TextField id="fullName" label="Full Name" variant="outlined" className='w-full' name='name' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.name} />
                        </div>

                        <div className='my-4 w-full'>
                            <TextField id="emailField" label="Email" variant="outlined" className='w-full' name='email' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.email} />
                        </div>

                        <div className='my-4 w-full relative'>
                            <TextField id="passwordField" label="Password" variant="outlined" className='w-full' type={`${isShowPassword === true ? 'text' : 'password'}`} name='password' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.password} />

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
                                    isLoading === true ? <CircularProgress /> : 'Register'
                                }
                            </Button>
                        </div>

                        <div className='text-center text-[15px] text-gray-600 mb-3'>
                            <span className=''>Already have an account?
                                <Link href={"/login"} className='text-primary hover:text-secondary font-[600]'> Login</Link>
                            </span>
                        </div>

                        <div className='text-center text-[15px] text-gray-600 mb-3'>
                            Or continue with social account
                        </div>

                        <Button
                            loading={false}
                            loadingPosition="end"
                            startIcon={<FcGoogle />}
                            variant="outlined"
                            size='large'
                            className='w-full !bg-gray-200 !text-gray-800 !font-[600] !py-3 !border !border-[rgba(0,0,0,0.1)]'
                            onClick={signInWithGoogle}
                        >
                            Sign Up With Google
                        </Button>
                    </form>
                </div>
            </div>

            <div className='circle1 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -bottom-[100px] -left-[15%]'></div>

            <div className='circle2 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -top-[100px] -right-[15%]'></div>


        </section>
    )
}

export default Register

// time  #19