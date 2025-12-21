"use client"
import AccountSidebar from '@/components/AccountSidebar'
import { Button } from '@mui/material';
import React, { useState } from 'react'
import OrderRow from './TableRow';
import Pagination from '@mui/material/Pagination';
import Search from '@/components/Search';

const MyOrders = () => {

    return (
        <section className='bg-gray-100 py-8'>
            <div className='container flex gap-10'>
                <div className='w-[20%]'>
                    <AccountSidebar />
                </div>

                <div className='wrapper w-[80%]'>
                    <div className='bg-white shadow-md rounded-md mb-5 p-5'>
                        <div className='flex items-center justify-between'>
                            <div className='info'>
                                <h1 className='text-[20px] font-[600] text-gray-600'>Orders</h1>
                                <p className='text-gray-500 '>There is <span className='text-primary font-bold'>5</span> orders</p>
                            </div>
                            <Search placeholder='Search Order...' width='300' />
                        </div>

                        <div class="overflow-x-auto w-full mt-5 scroll">
                            <table className='w-full'>
                                <thead className='bg-gray-200'>
                                    <tr>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'></th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Order Id</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Customer</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Paymant Id</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Phone Number</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Address</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Pincode</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Total Amount</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>User Id</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Order Status</th>
                                        <th className='text-[14px] text-gray-700 font-[600] px-4 py-3 whitespace-nowrap text-left'>Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />

                                </tbody>
                            </table>
                        </div>

                        <div className='flex items-center justify-center py-10'>
                            <Pagination count={10} showFirstButton showLastButton />
                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default MyOrders
