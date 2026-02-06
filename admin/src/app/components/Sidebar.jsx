"use client"
import React, { useContext, useState } from 'react'
import { RxDashboard } from "react-icons/rx";
import { LiaImageSolid } from "react-icons/lia";
import { MdOutlineCategory } from "react-icons/md";
import { TbBrandProducthunt } from "react-icons/tb";
import { TbUsers } from "react-icons/tb";
import { IoBagCheckOutline } from "react-icons/io5";
import { PiImagesSquare } from "react-icons/pi";
import { IoIosLogOut } from "react-icons/io";
import { Button } from '@mui/material';
import { LiaAngleDownSolid } from "react-icons/lia";
import Link from 'next/link';
import { Collapse } from 'react-collapse';

import { MyContext } from '@/context/ThemeProvider';
import { useRouter } from 'next/navigation';
import { fetchDataFromApp } from '@/utils/api';
import Cookies from 'js-cookie'

const Sidebar = () => {

    const [isOpenTab, setIsOpenTab] = useState(null)

    const context = useContext(MyContext)
    const router = useRouter();

    const logout = () => {

        fetchDataFromApp(`/api/user/logout?token=${Cookies.get('accessToken')}`, { withCredentials: true }).then(
            (res) => {
                if (res.error === false) {
                    context.setIsLogin(false);
                    Cookies.remove('accessToken')
                    Cookies.remove('refreshToken')
                    context.setUser(null)
                    context?.alertBox("success", res?.message);
                    router.push("/login")
                }
            })

    }

    const sidebarTab = [
        {
            name: "Dashboard",
            icon: <RxDashboard size={20} className='group-hover:text-primary' />,
            href: "/"
        },
        {
            name: "Home Slides",
            icon: <LiaImageSolid size={20} className='group-hover:text-primary' />,
            href: null,
            children: [
                {
                    name: "Home Slides List",
                    href: "/home-slides"
                },
                {
                    name: "Add Home Slide",
                    href: "/home-slides/add-home-slide"
                }
            ]
        },
        {
            name: "Category",
            icon: <MdOutlineCategory size={22} className='group-hover:text-primary' />,
            href: null,
            children: [
                {
                    name: "Category List",
                    href: "/category-list"
                },
                {
                    name: "Add New Category",
                    href: "/category-list/add-category"
                }
            ]
        },
        {
            name: "Products",
            icon: <TbBrandProducthunt size={22} className='group-hover:text-primary' />,
            href: null,
            children: [
                {
                    name: "Product List",
                    href: "/products-list"
                },
                {
                    name: "Add New Product",
                    href: "/products-list/add-product"
                }
            ]
        },
        {
            name: "Users",
            icon: <TbUsers size={22} className='group-hover:text-primary' />,
            href: "/users"
        },
        {
            name: "Orders",
            icon: <IoBagCheckOutline size={20} className='group-hover:text-primary' />,
            href: "/orders"
        },
        {
            name: "Banners",
            icon: <PiImagesSquare size={20} className='group-hover:text-primary' />,
            href: null,
            children: [
                {
                    name: "Banners List",
                    href: "/banners"
                },
                {
                    name: "Add New Banner",
                    href: "/banners/add-banner"
                }
            ]
        },
        {
            name: "Logout",
            icon: <IoIosLogOut size={20} className='group-hover:text-primary' />,
            href: null,
            isLogout: true  // Added
        }
    ]


    return (
        <aside className='w-full px-2 sticky top-0 z-50'>
            <div className='p-4 '>
                <Link href={"/"}>
                    <img src="/logo1.png" alt="logo" className='w-[200px]' />
                </Link>
            </div>

            <div className='scrolling'>
                {
                    sidebarTab && sidebarTab?.map((item, index) => {
                        return (
                            <React.Fragment key={item.name}>
                                {
                                    item?.href !== null ?
                                        <Link href={item?.href} key={index}>
                                            <Button className='w-full! text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3! group'>
                                                {item?.icon}{item?.name}
                                                {
                                                    item?.children && <LiaAngleDownSolid size={15} className='ml-auto' />
                                                }
                                            </Button>
                                        </Link>

                                        :

                                        // old button
                                        // <Button
                                        //     className='w-full! text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3! group'
                                        //     key={index} onClick={() => setIsOpenTab(isOpenTab === index ? null : index)}>
                                        //     {item?.icon}{item?.name}
                                        //     {
                                        //         item?.children && <LiaAngleDownSolid size={15} className={`ml-auto transition-all ${isOpenTab === index && 'rotate-180'}`} />
                                        //     }
                                        // </Button>

                                        // added new button
                                        <Button
                                            className='w-full! text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3! group'
                                            key={index} 
                                            onClick={() => {
                                                // If it's logout button, call handleLogout
                                                if (item?.isLogout) {
                                                    logout();
                                                } else {
                                                    setIsOpenTab(isOpenTab === index ? null : index);
                                                }
                                            }}
                                        >
                                            {item?.icon}{item?.name}
                                            {
                                                item?.children && <LiaAngleDownSolid size={15} className={`ml-auto transition-all ${isOpenTab === index && 'rotate-180'}`} />
                                            }
                                        </Button>

                                        
                                }

                                {
                                    item?.children &&
                                    <Collapse isOpened={isOpenTab === index ? true : false}>
                                        <div className='dropdown w-full flex flex-col gap-3 pl-12 py-1'>
                                            {
                                                item?.children.map((tab, index_) => {
                                                    return (
                                                        <Link href={tab?.href} key={index_} className='text-[14px] flex items-center gap-3 text-gray-600 hover:text-primary'>
                                                            {tab?.name}
                                                        </Link>
                                                    )
                                                })
                                            }
                                        </div>
                                    </Collapse>
                                }

                            </React.Fragment>
                        )
                    })
                }
            </div>

        </aside>
    )
}

export default Sidebar

