import Link from 'next/link'
import React from 'react'
import { FaAngleDown } from "react-icons/fa6";

const Nav = () => {
    return (
        <nav className='py-3 '>
            <div className='container flex items-center justify-between gap-5'>
                <Link href="/" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Home</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Fruits & Vegetables</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Meats & Seafood</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Breaksfast & Dairy</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Breads & Bakery</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Beverages</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Frozen Foods</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Biscuits & Snacks</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Grocery & Staples</Link>
                <Link href="/products" className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Beverages</Link>
                <div className='relative group'>
                    <span><Link href="/" className='text-[17px] text-gray-800 font-[500] hover:text-primary flex items-center gap-1 cursor-pointer'>More
                        <FaAngleDown size={18} /></Link></span>

                    <div className='dropdown-menu flex flex-col absolute top-[100%] right-0 bg-white shadow-md rounded-md overflow-hidden w-[200px] invisible opacity-0 transition group-hover:opacity-100 group-hover:visible pt-4 z-50'>
                        <Link href="/products" className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-4'>Fruits & Vegetables</Link>
                        <Link href="/products" className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-4'>Meats & Seafood</Link>
                        <Link href="/products" className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-4'>Breaksfast & Dairy</Link>
                        <Link href="/products" className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-4'>Breads & Bakery</Link>
                        <Link href="/products" className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-4'>Beverages</Link>
                        <Link href="/products" className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-4'>Beverages</Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Nav
