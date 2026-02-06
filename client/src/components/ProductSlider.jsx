"use client"
import React from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import ProductItem from './ProductItem';

const ProductSlider = () => {
  return (
    <div className='productSlider'>
      <Swiper
      slidesPerView={6}
        spaceBetween={5}
        navigation={true}
        modules={[Navigation]}
        className="productSlider"
      >
        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>
        
        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
          <ProductItem />
        </SwiperSlide>

      </Swiper>
    </div>
  )
}

export default ProductSlider
