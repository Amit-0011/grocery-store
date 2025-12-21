"use client"
import React, { useRef, useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import Image from 'next/image';
import InnerImageZoom from 'react-inner-image-zoom';
import "../app/zoomSlider.css"

const ProductZoom = () => {

    const [slideIndex, setSlideIndex] = useState(0);
    const zoomSliderBig = useRef();
    const zoomSliderSml = useRef();

    const goToSlide = (index) => {
        setSlideIndex(index)
        zoomSliderSml.current.swiper.slideTo(index);
        zoomSliderBig.current.swiper.slideTo(index);
    }

    return (
        <div className='imageWrapper w-[30%]'>
            <div className='isSliderWrapper border border-[rgba(0,0,0,0.2)] rounded-lg overflow-hidden'>
                <Swiper className="bigSlider" ref={zoomSliderBig}>
                    <SwiperSlide>
                        <div className='item'>
                            <InnerImageZoom 
                            zoomType='hover'
                            zoomScale={1}
                            src={"/productImage1.webp"}
                            />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <InnerImageZoom 
                            zoomType='hover'
                            zoomScale={1}
                            src={"/productImage3.webp"}
                            />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <InnerImageZoom 
                            zoomType='hover'
                            zoomScale={1}
                            src={"/productImage4.webp"}
                            />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <InnerImageZoom 
                            zoomType='hover'
                            zoomScale={1}
                            src={"/productImage5.webp"}
                            />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item'>
                            <InnerImageZoom 
                            zoomType='hover'
                            zoomScale={1}
                            src={"/productImage6.webp"}
                            />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

            <div className='smSliderWrapper pt-4'>
                <Swiper
                    slidesPerView={5}
                    spaceBetween={10}
                    ref={zoomSliderSml}
                    className="smlSlider">
                    <SwiperSlide>
                        <div className={`item border ${slideIndex === 0 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'}  p-3 cursor-pointer rounded-md`}
                            onClick={() => goToSlide(0)}>
                            <Image src={"/productImage1.webp"} alt="product image" className='w-full' width={80} height={80} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`item border ${slideIndex === 1 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'}  p-3 cursor-pointer rounded-md`}
                            onClick={() => goToSlide(1)}>
                            <Image src={"/productImage3.webp"} alt="product image" className='w-full' width={80} height={80} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`item border ${slideIndex === 2 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'}  p-3 cursor-pointer rounded-md`}
                            onClick={() => goToSlide(2)}>
                            <Image src={"/productImage4.webp"} alt="product image" className='w-full' width={80} height={80} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`item border ${slideIndex === 3 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'}  p-3 cursor-pointer rounded-md`}
                            onClick={() => goToSlide(3)}>
                            <Image src={"/productImage5.webp"} alt="product image" className='w-full' width={80} height={80} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={`item border ${slideIndex === 4 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'}  p-3 cursor-pointer rounded-md`}
                            onClick={() => goToSlide(4)}>
                            <Image src={"/productImage6.webp"} alt="product image" className='w-full' width={80} height={80} />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

        </div>
    )
}

export default ProductZoom
