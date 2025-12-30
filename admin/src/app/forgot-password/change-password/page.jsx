// "use client"
// import React, { useContext, useEffect, useState } from 'react'
// import TextField from '@mui/material/TextField';
// import IconButton from '@mui/material/IconButton';
// import { FaEye } from "react-icons/fa";
// import { FaEyeSlash } from "react-icons/fa";
// import { Button } from '@mui/material';
// import Link from 'next/link';
// import { FcGoogle } from "react-icons/fc";
// import { GoArrowLeft } from "react-icons/go";
// import { useRouter } from 'next/navigation';
// import { MyContext } from '@/context/ThemeProvider';
// import Cookies from 'js-cookie';
// import CircularProgress from '@mui/material/CircularProgress';
// import { postData } from '@/utils/api';

// const ChangePassword = () => {

//     const [isShowPassword, setIsShowPassword] = useState(false)
//     const [isLoading, setIsLoading] = useState(false);

//     const [formFields, setFormFields] = useState({
//         email: Cookies.get('userEmail'),
//         newPassword: "",
//         confirmPassword: ""
//     })

//     const context = useContext(MyContext);

//     const router = useRouter();

//     useEffect(() => {
//         Cookies.remove('actionType');
//     }, [])

//     const onChangeInput = (e) => {
//         const { name, value } = e.target;
//         setFormFields(() => {
//             return {
//                 ...formFields,
//                 [name]: value
//             }
//         })
//     }

//     const validateValue = Object.values(formFields).every(el => el)

//     const handleSubmit = (e) => {
//         e.preventDefault()
//         setIsLoading(true);

//         if (formFields.newPassword == "") {
//             context?.alertBox("error", "Please enter your new password")
//             setIsLoading(false)
//             return false
//         }

//         if (formFields.confirmPassword == "") {
//             context?.alertBox("error", "Please enter your confirm password")
//             setIsLoading(false)
//             return false
//         }

//         postData("/api/user/forgot-password/change-password", formFields).then((res) => {
//             if (res?.error !== true) {
//                 setTimeout(() => {
//                     setIsLoading(false);
//                     context?.alertBox("success", res?.message);
//                     Cookies.remove('userEmail');
//                     router.push("/login")
//                 }, 1000)
//             } else {
//                 context?.alertBox("error", res?.message);
//                 setIsLoading(false)
//             }
//         });

//     }


//     return (
//         <section className='py-20 w-full bg-gray-100 flex items-center justify-center relative overflow-hidden'>
//             <div className='container'>

//                 <div className='bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto'>
//                     <div className='text-center'>
//                         <img src={"/forgot-password.png"} alt="image" className='m-auto' />
//                         <h1 className='text-center text-[20px] font-[500] text-gray-800 mb-6 mt-5'>Change Password</h1>
//                     </div>

//                     <form onSubmit={handleSubmit}>

//                         {/* <div className='my-4 w-full'>
//                             <TextField id="newPassword" label="New Password" variant="outlined" className='w-full' type={`${isShowPassword === true ? 'text' : 'password'}`} name='newPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.newPassword} />
//                         </div> */}

//                         <div className='my-4 w-full relative'>
//                             <TextField id="newPassword" label="New Password" variant="outlined" className='w-full' type={`${isShowPassword === true ? 'text' : 'password'}`} name='newPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.newPassword} />

//                             <IconButton aria-label="password" size="large" className='!absolute top-[5px] right-[5px] z-50' onClick={() => setIsShowPassword(!isShowPassword)}>
//                                 {
//                                     isShowPassword === true ?
//                                         <FaEye size={20} />
//                                         : <FaEyeSlash size={20} />
//                                 }
//                             </IconButton>
//                         </div>

//                         {/* <div className='my-4 w-full'>
//                             <TextField id="confirmPassword" label="Confirm Password" variant="outlined" className='w-full' type='text' name='confirmPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.confirmPassword} />
//                         </div> */}

//                         <div className='my-4 w-full relative'>
//                             <TextField id="confirmPassword" label="Confirm Password" variant="outlined" className='w-full' type={`${isShowPassword === true ? 'text' : 'password'}`} name='confirmPassword' onChange={onChangeInput} disabled={isLoading === true ? true : false} value={formFields.confirmPassword} />

//                             <IconButton aria-label="password" size="large" className='!absolute top-[5px] right-[5px] z-50' onClick={() => setIsShowPassword(!isShowPassword)}>
//                                 {
//                                     isShowPassword === true ?
//                                         <FaEye size={20} />
//                                         : <FaEyeSlash size={20} />
//                                 }
//                             </IconButton>
//                         </div>





//                         <div className='my-4 w-full relative'>
//                             <Button type='submit' className='w-full btn-g !py-4 !text-[16px] ' disabled={!validateValue}>
//                                 {
//                                     isLoading === true ? <CircularProgress /> : 'Submit'
//                                 }
//                             </Button>
//                         </div>
//                     </form>


//                 </div>
//             </div>

//             <div className='circle1 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -bottom-[100px] -left-[15%]'></div>

//             <div className='circle2 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -top-[100px] -right-[15%]'></div>

//         </section>
//     )
// }

// export default ChangePassword



"use client";

import React, { useContext, useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Button } from '@mui/material';
import Link from 'next/link';
import { GoArrowLeft } from "react-icons/go";
import { useRouter } from 'next/navigation';
import { MyContext } from '@/context/ThemeProvider';
import Cookies from 'js-cookie';
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '@/utils/api';

const ChangePassword = () => {

    const [isShowPassword, setIsShowPassword] = useState(false);
    const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [formFields, setFormFields] = useState({
        email: "",
        newPassword: "",
        confirmPassword: ""
    });

    const context = useContext(MyContext);
    const router = useRouter();

    useEffect(() => {
        const userEmail = Cookies.get('userEmail');
        
        // If no email in cookie, redirect to forgot password page
        if (!userEmail) {
            context?.alertBox("error", "Session expired. Please try again.");
            router.push("/forgot-password");
            return;
        }

        // Set email from cookie
        setFormFields(prev => ({
            ...prev,
            email: userEmail
        }));

        // Remove actionType cookie
        Cookies.remove('actionType');
    }, [router, context]);

    const onChangeInput = (e) => {
        const { name, value } = e.target;
        setFormFields(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateValue = formFields.newPassword && formFields.confirmPassword;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formFields.email) {
            context?.alertBox("error", "Email not found. Please try again.");
            router.push("/forgot-password");
            return;
        }

        if (formFields.newPassword === "") {
            context?.alertBox("error", "Please enter your new password");
            return;
        }

        if (formFields.newPassword.length < 6) {
            context?.alertBox("error", "Password must be at least 6 characters long");
            return;
        }

        if (formFields.confirmPassword === "") {
            context?.alertBox("error", "Please enter your confirm password");
            return;
        }

        if (formFields.newPassword !== formFields.confirmPassword) {
            context?.alertBox("error", "Passwords do not match");
            return;
        }

        setIsLoading(true);

        postData("/api/user/forgot-password/change-password", formFields)
            .then((res) => {
                if (res?.error !== true) {
                    context?.alertBox("success", res?.message || "Password changed successfully!");
                    
                    // Clear cookies
                    Cookies.remove('userEmail');
                    
                    // Redirect to login after 1.5 seconds
                    setTimeout(() => {
                        setIsLoading(false);
                        router.push("/login");
                    }, 1500);
                } else {
                    context?.alertBox("error", res?.message || "Failed to change password. Please try again.");
                    setIsLoading(false);
                }
            })
            .catch((error) => {
                console.error("Change password error:", error);
                context?.alertBox("error", "An error occurred. Please try again.");
                setIsLoading(false);
            });
    };

    return (
        <section className='w-full fixed top-0 left-0 z-100 bg-white min-h-screen'>
            <img src={"/background.png"} alt="background" className='w-full h-full object-cover opacity-5 fixed top-0 left-0' />

            {/* Header with Logo and Buttons */}
            <div className='w-full fixed top-0 left-0 py-3 bg-white/80 backdrop-blur-sm z-50'>
                <div className='w-[90%] m-auto flex items-center justify-between'>
                    <img src={"/logo.png"} alt="logo" />

                    <div className='flex items-center gap-3'>
                        <Link href={"/login"}>
                            <Button className='bg-gray-100! px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-[500]!'>
                                SIGN IN
                            </Button>
                        </Link>
                        <Link href={"/register"}>
                            <Button className='px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-[500]!'>
                                SIGN UP
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className='absolute top-0 left-0 w-full h-screen flex items-center justify-center pt-[80px] pb-[20px] overflow-y-auto'>
                <div className='w-[500px] max-w-[90%]'>
                    <div className='bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] shadow-sm'>
                        <div className='text-center'>
                            <img src={"/forgot-password.png"} alt="image" className='m-auto w-[80px]' />
                            <h1 className='text-center text-[20px] font-[500] text-gray-800 mt-3 mb-2'>
                                Change Password
                            </h1>
                            {/* <p className='text-[14px] text-gray-600 mb-6'>
                                Enter your new password below
                            </p> */}
                        </div>

                        <form onSubmit={handleSubmit}>
                            {/* New Password Field */}
                            <div className='my-4 w-full relative'>
                                <TextField 
                                    id="newPassword" 
                                    label="New Password" 
                                    variant="outlined" 
                                    className='w-full' 
                                    type={isShowPassword ? 'text' : 'password'} 
                                    name='newPassword' 
                                    onChange={onChangeInput} 
                                    disabled={isLoading} 
                                    value={formFields.newPassword}
                                    autoComplete="new-password"
                                />

                                <IconButton 
                                    aria-label="toggle password visibility" 
                                    size="large" 
                                    className='!absolute top-[5px] right-[5px] z-50' 
                                    onClick={() => setIsShowPassword(!isShowPassword)}
                                    disabled={isLoading}
                                >
                                    {isShowPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
                                </IconButton>
                            </div>

                            {/* Confirm Password Field */}
                            <div className='my-4 w-full relative'>
                                <TextField 
                                    id="confirmPassword" 
                                    label="Confirm Password" 
                                    variant="outlined" 
                                    className='w-full' 
                                    type={isShowConfirmPassword ? 'text' : 'password'} 
                                    name='confirmPassword' 
                                    onChange={onChangeInput} 
                                    disabled={isLoading} 
                                    value={formFields.confirmPassword}
                                    autoComplete="new-password"
                                />

                                <IconButton 
                                    aria-label="toggle confirm password visibility" 
                                    size="large" 
                                    className='!absolute top-[5px] right-[5px] z-50' 
                                    onClick={() => setIsShowConfirmPassword(!isShowConfirmPassword)}
                                    disabled={isLoading}
                                >
                                    {isShowConfirmPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
                                </IconButton>
                            </div>

                            {/* Submit Button */}
                            <div className='my-4 w-full relative'>
                                <Button 
                                    type='submit' 
                                    className='w-full btn-g !py-4 !text-[16px]' 
                                    disabled={!validateValue || isLoading}
                                >
                                    {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Change Password'}
                                </Button>
                            </div>

                            {/* Back to Login Link */}
                            <div className='text-center flex'>
                                <Link 
                                    href={"/login"} 
                                    className='text-center text-[15px] text-primary hover:text-secondary font-[600] flex items-center m-auto gap-1'
                                >
                                    <GoArrowLeft size={20} />
                                    Back to login
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ChangePassword;