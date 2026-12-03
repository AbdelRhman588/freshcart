"use client"
import React from 'react'
import { Navigation, Pagination} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Slider({spaceBetween = 0  , slidePerview = 1 , listOfImages ,heightClass

 } : {
  spaceBetween? :number ;
   slidePerview?: number ;
    listOfImages : string[] ;
    heightClass : string ;
 }) {
  return (
    <Swiper    
    modules={[Navigation, Pagination]}
    className={`${heightClass} my-4`}
      spaceBetween={spaceBetween}
      slidesPerView={slidePerview}
      pagination={{
  clickable: true,
  renderBullet(index, className) {
    return `<span class="${className} w-4! h-4! bg-white!  rounded-full"></span>`;
  },
}}
   navigation
    >
  {listOfImages.map((src => <SwiperSlide key={src} >
    
<img  src={src} className="w-full"   alt={src}/>

  </SwiperSlide>    ))}
      ...
    </Swiper>
  );
};
 
