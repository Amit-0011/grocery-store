"use client"
import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import Image from 'next/image';
import { Navigation, Autoplay } from 'swiper/modules'


const HomeSlider = () => {
    return (
        <div className='homeSlider'>
            <div className='container'>
                <Swiper
                    navigation={true}
                    modules={[Navigation, Autoplay]}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    className="mySwiper">
                    <SwiperSlide>
                        <div className='item'>
                            <img src={"/slide1.png"} alt='slide1' width={1344} height={514} className='w-full rounded-md'  />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <img src={"/slide2.webp"} alt='slide1' width={1344} height={514} className='w-full rounded-md ' />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <img src={"/slide3.webp"} alt='slide1' width={1344} height={514} className='w-full rounded-md ' />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <img src={"/slide1.png"} alt='slide1' width={1344} height={514} className='w-full rounded-md'  />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    )
}

export default HomeSlider
