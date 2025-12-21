"use client"
import { Button } from '@mui/material';
import React, { useState } from 'react'
import { MdDateRange } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';

const OrderRow = () => {

    const [expandIndex, setExpandIndex] = useState(false);

    const [orderStatus, setOrderStatus] = useState('Confirm');

    const handleChange = (event) => {
        setOrderStatus(event.target.value);
    };

    return (
        <>
            <tr className='border-b-[1px] border-[rgba(0,0,0,0.1)] hover:bg-gray-50'>
                <td className='text-[14px] text-gray-700 px-4 py-2 font-bold'>
                    <Button
                        className='!min-w-[40px] !h-[40px] !w-[40px] !rounded-full !text-gray-500 !bg-gray-100 hover:!bg-gray-200'
                        onClick={() => setExpandIndex(!expandIndex)}
                    >
                        <FaAngleDown size={20} className={`transition-all ${expandIndex === true && 'rotate-180'}`} />
                    </Button>
                </td>
                <td className='text-[14px] text-gray-700 px-4 py-2 font-bold'>#3413</td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2'>
                    <div className='flex items-center gap-3 w-[300px]'>
                        <div className='rounded-full w-[50px] h-[50px] overflow-hidden'>
                            <img src={"/chProfile.jpg"} alt="image" />
                        </div>

                        <div className='info flex flex-col gap-0'>
                            <span className='text-gray-800 text-[14px] '>Dr. Ernest Fritsch-Shanahan</span>
                            <span className='text-gray-500 text-[14px]'>august17@hotmail.com</span>
                        </div>

                    </div>
                </td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2 whitespace-nowrap'>pay_RLSUjirStvN9Zu</td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2 whitespace-nowrap'>+91 6299580285</td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2'>
                    <div className=' w-[350px] py-3'>
                        <span className='bg-gray-200 rounded-md px-2 py-1 border border-[rgba(0,0,0,0.1)]'>Home</span>
                        <p className='pt-2'>H No 222 Street No 6 Adarsh Mohalla Delhi near govt school Delhi India</p>
                    </div>
                </td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2'>110053</td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2'>$540</td>
                <td className='text-[14px] font-[500] px-4 py-2 whitespace-nowrap text-primary font-bold'>67ced8a3d9ec6f3a176344cf</td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2'>
                    <Select
                        value={orderStatus}
                        onChange={handleChange}
                        displayEmpty
                        inputProps={{ 'aria-label': 'Without label' }}
                        size='small'
                    >
                        <MenuItem value={'Confirm'}>Confirm</MenuItem>
                        <MenuItem value={'Ordered'}>Ordered</MenuItem>
                        <MenuItem value={'Delivered'}>Delivered</MenuItem>
                    </Select>
                </td>
                <td className='text-[14px] text-gray-700 font-[500] px-4 py-2 whitespace-nowrap'>
                    <div className='flex items-center gap-1'>
                        <MdDateRange size={20} />2025-10-14
                    </div>
                </td>
            </tr>

            {
                expandIndex === true &&
                <tr className='bg-gray-100'>
                    <td colSpan={3} className='p-5'>
                        <div className='flex items-center gap-3'>
                            <div className='img rounded-md overflow-hidden w-[80px] h-[80px]'>
                                <img src={"/7.webp"} alt="image" className='w-full h-full object-cover' />
                            </div>

                            <div className='info flex flex-col'>
                                <h2 className='text-gray-900 text-[15px] front-[500]'>Tasty Metal Shirt</h2>
                                <span className='text-gray-600 text-[13px] front-[500]'>Shoes</span>
                                <span className='text-gray-600 text-[13px] front-[500]'>Unit Price: $410.00</span>
                            </div>
                        </div>
                    </td>
                    <td colSpan={2} className='p-5'>
                        X2
                    </td>
                    <td colSpan={1} className='p-5'>
                        <span className='text-gray-950 font-[500]'>$820</span>
                    </td>
                    <td colSpan={1} className='p-5'></td>
                    <td colSpan={1} className='p-5'></td>
                    <td colSpan={1} className='p-5'></td>
                    <td colSpan={1} className='p-5'></td>
                    <td colSpan={1} className='p-5'></td>
                </tr>
            }
        </>
    )
}

export default OrderRow
