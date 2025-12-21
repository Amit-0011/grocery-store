"use client"
import React, { useState } from 'react'
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Rating from '@mui/material/Rating';
import ProductBox from '@/app/components/UploadBox';
import { IoMdClose } from "react-icons/io";
import { Button } from '@mui/material';

const AddProduct = () => {

  const [categoryVal, setCategoryVal] = useState('');
  const [value, setValue] = useState(1);

  const handleChangeCategory = (event) => {
    setCategoryVal(event.target.value);
  };

  const [isFeaturedVal, setIsFeaturedVal] = useState('');

  const handleChangIsFeatured = (event) => {
    setIsFeaturedVal(event.target.value);
  };

  return (
    <div className='px-5 py-4'>
      <div className='bg-white shadow-md rounded-md p-5'>
        <h2 className='text-[18px] font-[600] text-gray-700'>Add Product</h2>

        <form className='mt-5'>
          <div className='form-group mb-4 flex flex-col gap-1'>
            <span className='text-[15px] text-gray-800'>Product Name</span>
            <input type="text" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' />
          </div>

          <div className='form-group mb-4 flex flex-col gap-1'>
            <span className='text-[15px] text-gray-800'>Product Description</span>
            <textarea type="text" className='w-full h-[120px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 py-3 text-[14px]' />
          </div>

          <div className='grid grid-cols-4 gap-5'>
            <div className='col flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Product Category</span>
              <Select
                value={categoryVal}
                onChange={handleChangeCategory}
                displayEmpty
                inputProps={{ 'aria-label': 'Without label' }}
                size='small'
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={10}>Fruits & Vegetables</MenuItem>
                <MenuItem value={20}>Meats & Seafood</MenuItem>
                <MenuItem value={30}>Breaksfast & Dairy</MenuItem>
                <MenuItem value={30}>Breads & Bakery</MenuItem>
              </Select>
            </div>

            <div className='col mb-4 flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Product Price</span>
              <input type="number" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' />
            </div>

            <div className='col mb-4 flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Product Old Price</span>
              <input type="number" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' />
            </div>

            <div className='col flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Is Featured?</span>
              <Select
                value={isFeaturedVal}
                onChange={handleChangIsFeatured}
                displayEmpty
                inputProps={{ 'aria-label': 'Without label' }}
                size='small'
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={10}>True</MenuItem>
                <MenuItem value={20}>False</MenuItem>
              </Select>
            </div>

            <div className='col mb-4 flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Product Stock</span>
              <input type="number" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' />
            </div>

            <div className='col mb-4 flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Product Brand</span>
              <input type="text" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' />
            </div>

            <div className='col mb-4 flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Product Discount</span>
              <input type="number" className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]' />
            </div>

            <div className='col mb-4 flex flex-col gap-1'>
              <span className='text-[15px] text-gray-800'>Product Rating</span>
              <Rating
                name="simple-controlled"
                value={value}
                onChange={(event, newValue) => {
                  setValue(newValue);
                }}
              />
            </div>

          </div>

          <div className='flex flex-col gap-1 mt-2'>
            <h2 className='text-[16px] font-[600] text-gray-700'>Media & Images</h2>

            <div className='flex items-center gap-4 mt-2'>

              <div className='w-[150px] h-[120px] rounded-md bg-gray-100 border border-[rgba(0,0,0,0.1)] flex items-center justify-center flex-col gap-2 relative'>
                <img src="https://serviceapi.spicezgold.com/download/1742452286104_good-life-refined-rice-bran-oil-1-l-product-images-o491472706-p491472706-0-202205172238(1).webp" alt="image" className='w-full h-full object-cover' />

                <span className='flex items-center justify-center bg-red-700 rounded-full w-6 h-6 absolute -top-[8px] -right-[8px] cursor-pointer'>
                  <IoMdClose size={20} className='text-white' />
                </span>

              </div>

              <ProductBox />

            </div>

          </div>
          <br />
          <Button className='btn-g !px-7'>Publish & View</Button>

        </form>

      </div>
    </div>
  )
}

export default AddProduct
