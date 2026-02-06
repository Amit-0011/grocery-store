"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext, useRef, useState } from 'react'
import Search from './Search'
import { FaRegHeart } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";
import Nav from './Nav';
import Tooltip from '@mui/material/Tooltip';
import { MyContext } from '@/context/ThemeProvider';
import { Button } from '@mui/material'
import { FaCircleUser } from "react-icons/fa6";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { FaRegUser } from "react-icons/fa6";
import { MdOutlineLocationOn } from "react-icons/md";
import { IoMdLogOut } from "react-icons/io";
import { fetchDataFromApp } from '@/utils/api'
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'
import { IoBagCheckOutline } from "react-icons/io5";
import { FiMapPin } from "react-icons/fi";




const Header = () => {

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const context = useContext(MyContext)

    const router = useRouter();

    const logout = () => {
        setAnchorEl(null);

        fetchDataFromApp(`/api/user/logout?token=${Cookies.get('accessToken')}`, { withCredentials: true }).then(
            (res) => {
                if (res.error === false) {
                    context.setIsLogin(false);
                    Cookies.remove('accessToken')
                    Cookies.remove('refreshToken')
                    context.setUser(null)
                    context?.alertBox("success", res?.message);
                    router.push("/")
                }
            })

    }

    return (
        <>
            <div className='headerWrapper sticky top-0 z-50 bg-white shadow-sm'>
                <header className='py-3 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                    <div className='container flex items-center justify-between'>
                        <div className='logo'>
                            <Link href={"/"}>
                                <Image src={"/logo1.png"} width={230} height={61} alt='logo' />
                            </Link>
                        </div>

                        <Search placeholder='Search for products...' width='800' />

                        <div className='flex items-center gap-5 '>
                            {
                                context?.isLogin === false ?
                                    <div className='flex items-center gap-3'>
                                        <Link href={"/login"} className='hover:text-primary' >Login</Link>
                                        <span>|</span>
                                        <Link href={"/register"} className='hover:text-primary'>Register</Link>
                                    </div>
                                    :

                                    <div className='flex items-center gap-1 relative'>
                                        <Button className='capitalize! text-gray-800! text-left! justify-start! gap-3 bg-gray-200! px-3!' onClick={handleClick}>
                                            <FaCircleUser size={30} className='text-gray-500 ' />
                                            <div className='info flex flex-col leading-5'>
                                                <span className='text-gray-600 lowercase'>{context?.user?.email}</span>
                                                <span>{context?.user?.name.toLowerCase()}</span>
                                            </div>
                                        </Button>

                                        <Menu
                                            anchorEl={anchorEl}
                                            id="account-menu"
                                            open={open}
                                            onClose={handleClose}
                                            onClick={handleClose}
                                            slotProps={{
                                                paper: {
                                                    elevation: 0,
                                                    sx: {
                                                        overflow: 'visible',
                                                        filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                                        mt: 1.5,
                                                        '& .MuiAvatar-root': {
                                                            width: 32,
                                                            height: 32,
                                                            ml: -0.5,
                                                            mr: 1,
                                                        },
                                                        '&::before': {
                                                            content: '""',
                                                            display: 'block',
                                                            position: 'absolute',
                                                            top: 0,
                                                            right: 14,
                                                            width: 10,
                                                            height: 10,
                                                            bgcolor: 'background.paper',
                                                            transform: 'translateY(-50%) rotate(45deg)',
                                                            zIndex: 0,
                                                        },
                                                    },
                                                },
                                            }}
                                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                        >
                                            <MenuItem onClick={handleClose}>
                                                <Link href={"/my-account"} >
                                                    <div className='flex items-center gap-1 w-full'>
                                                        <span className='w-5 flex'><FaRegUser size={17} /></span> My Profile
                                                    </div>
                                                </Link>
                                            </MenuItem>

                                            <MenuItem onClick={handleClose}>
                                                <Link href={"/my-list"} >
                                                    <div className='flex items-center gap-1 w-full'>
                                                        <span className='w-5 flex'><FaRegHeart size={17} /></span> My List
                                                    </div>
                                                </Link>
                                            </MenuItem>

                                            <MenuItem onClick={handleClose}>
                                                <Link href={"/address"} >
                                                    <div className='flex items-center gap-1 w-full'>
                                                        <span className='w-5 flex'><FiMapPin size={18} /></span> Address
                                                    </div>
                                                </Link>
                                            </MenuItem>

                                            <MenuItem onClick={handleClose}>
                                                <Link href={"/my-orders"} >
                                                    <div className='flex items-center gap-1 w-full'>
                                                        <span className='w-5 flex'><IoBagCheckOutline size={18} /></span> My Orders
                                                    </div>
                                                </Link>
                                            </MenuItem>

                                            <MenuItem onClick={logout}>
                                                <div className='flex items-center gap-1 w-full'>
                                                    <span className='w-5 flex'><IoMdLogOut size={17} /></span> Logout
                                                </div>
                                            </MenuItem>

                                        </Menu>
                                    </div>

                            }


                            <div className='flex items-center gap-8 '>
                                <Tooltip title="Wishlist">
                                    <Link href={"/my-list"} className='relative flex group'>
                                        <span className='bg-[#DC2626] w-6 h-6 text-white rounded-full flex items-center justify-center absolute -top-[10px] -right-[17px] z-50'>3</span>
                                        <FaRegHeart size={25} className='text-gray-700 group-hover:text-primary' />
                                    </Link>
                                </Tooltip>

                                <Tooltip title="Cart">
                                    <Link href={"/cart"} className='relative flex group'>
                                        <span className='bg-[#DC2626] w-6 h-6 text-white rounded-full flex items-center justify-center absolute -top-[10px] -right-[17px] z-50'>3</span>
                                        <HiOutlineShoppingBag size={30} className='text-gray-700 group-hover:text-primary' />
                                    </Link>
                                </Tooltip>
                            </div>
                        </div>

                    </div>
                </header>
                <Nav />
            </div>
        </>
    )
}

export default Header
