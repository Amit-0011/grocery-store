"use client"
import { Button } from '@mui/material';
import React, { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const SalesAndUsersCharts = () => {

    const [isActiveChart, setIsActiveChart] = useState(0)

    const salesData = [
        {
            name: 'JAN',
            sales: 250,
        },
        {
            name: 'FEB',
            sales: 1245,
        },
        {
            name: 'MAR',
            sales: 456,
        },
        {
            name: 'APRIL',
            sales: 205,
        },
        {
            name: 'MAY',
            sales: 872,
        },
        {
            name: 'JUN',
            sales: 354,
        },
        {
            name: 'JUL',
            sales: 324,
        },
        {
            name: 'AUG',
            sales: 3245,
        },
        {
            name: 'SEP',
            sales: 4040,
        },
        {
            name: 'OCT',
            sales: 1245,
        },
        {
            name: 'NOV',
            sales: 354,
        },
        {
            name: 'DEC',
            sales: 5588,
        },
    ];

    const usersData = [
        {
            name: 'JAN',
            users: 842,
        },
        {
            name: 'FEB',
            users: 867,
        },
        {
            name: 'MAR',
            users: 868,
        },
        {
            name: 'APRIL',
            users: 454,
        },
        {
            name: 'MAY',
            users: 343,
        },
        {
            name: 'JUN',
            users: 823,
        },
        {
            name: 'JUL',
            users: 324,
        },
        {
            name: 'AUG',
            users: 3245,
        },
        {
            name: 'SEP',
            users: 1202,
        },
        {
            name: 'OCT',
            users: 752,
        },
        {
            name: 'NOV',
            users: 354,
        },
        {
            name: 'DEC',
            users: 5588,
        },
    ];

    return (
        <div className='bg-white p-5 rounded-md shadow-md mt-5'>

            <div className='flex items-center justify-between'>
                <h2 className='text-[18px] text-gray-700 font-[600]'>Total Users & Total Sales</h2>
                <div className='flex items-center gap-2'>
                    <Button variant="text" className='text-primary! capitalize! font-bold! '
                        onClick={() => setIsActiveChart(0)}>Total Sales</Button>
                    <Button variant="text" className='text-blue-500! capitalize! font-bold! '
                        onClick={() => setIsActiveChart(1)}>Total Users</Button>
                </div>
            </div>

            {
                isActiveChart === 0 &&
                <div className='w-full mt-5'>
                    <AreaChart
                        style={{ width: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                        responsive
                        data={salesData}
                        margin={{
                            top: 20,
                            right: 0,
                            left: 0,
                            bottom: 0,
                        }}
                    >
                        {/* <CartesianGrid strokeDasharray="3 3" /> */}
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#555", fontWeight: 500 }} />
                        <YAxis width="auto" tick={{ fontSize: 12, fill: "#555", fontWeight: 500 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="sales" stroke="#02B290" fill="#5ff4d6" />
                    </AreaChart>
                </div>
            }

            {
                isActiveChart === 1 &&
                <div className='w-full mt-5'>
                    <AreaChart
                        style={{ width: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                        responsive
                        data={usersData}
                        margin={{
                            top: 20,
                            right: 0,
                            left: 0,
                            bottom: 0,
                        }}
                    >
                        {/* <CartesianGrid strokeDasharray="3 3" /> */}
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#555", fontWeight: 500 }} />
                        <YAxis width="auto" tick={{ fontSize: 12, fill: "#555", fontWeight: 500 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="users" stroke="#0263b2" fill="#37a1f7" />
                    </AreaChart>
                </div>
            }

        </div>
    )
}

export default SalesAndUsersCharts
