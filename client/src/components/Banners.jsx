"use client"
import React from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import Link from 'next/link';

const Banners = () => {
    return (
        <div className='py-5 bg-white pt-0 pb-0'>
            <div className='container'>
                <Swiper
                    slidesPerView={3}
                    spaceBetween={25}
                    navigation={true}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    <SwiperSlide >
                        <Link href={"/"} className='item group rounded-lg overflow-hidden w-full'>
                            <img src={"/banner1.jpg"} alt="banner" className='w-full transition group-hover:scale-105 rounded-md' />
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide >
                        <Link href={"/"} className='item group rounded-md overflow-hidden'>
                            <img src={"/banner2.jpg"} alt="banner" className='w-full transition group-hover:scale-105 rounded-md' />
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide >
                        <Link href={"/"} className='item group rounded-md overflow-hidden'>
                            <img src={"/banner3.jpg"} alt="banner" className='w-full transition group-hover:scale-105 rounded-md' />
                        </Link>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    )
}

export default Banners
