import React from 'react'
import { FaRegStar } from "react-icons/fa";
import { LuHeart, LuRefreshCw, LuEye } from "react-icons/lu";
import { Button } from '@/components/ui/button';
import { ProductType } from '@/api/types/product.type';
import AddBtn from './../AddBtn/AddBtn';

export default function ProductCard({product}  : {product : ProductType} ) {
  return (
    <div>
  
  <div className= "border rounded-lg">
<img src={product.imageCover} alt={product.title} className="w-full" />
<h2 className='line-clamp-1'>{product.title}</h2>
<h3 className='line-clamp-1'>{product.description}</h3>
<div className="rate flex items-center gap-2   " >
  <FaRegStar className='text-yellow-500' />
  <FaRegStar   className='text-yellow-500'  />
  {product.ratingsAverage}
{`(  ${product.ratingsQuantity})`} reviews
  </div>  
<div className= "price flex justify-between items-center">
{product.priceAfterDiscount ? (
<>
<div className= "flex gap-3 items-center">

<span className="text-[#16A34A] font-bold text-lg">{product.priceAfterDiscount}EG</span>
<span className = "text-sm text-slate-600 line-through">{product.price}EG</span>
</div>
</>

) : (  product.price 

 )  }
<AddBtn id={product._id} />




<div className="absolute top-6 right-12 flex flex-col gap-6">


  <button className="text-gray-600 hover:text-red-500 transition duration-300">
    <LuHeart size={23} strokeWidth={2} />
  </button>


  <button className="text-gray-600 hover:text-green-600 transition ">
    <LuRefreshCw size={23} strokeWidth={2} />
  </button>

  
  <button className="text-gray-600 hover:text-green-600 transition duration-300">
    <LuEye size={23} strokeWidth={2} />
  </button>

</div>
</div>
  </div>
  </div>
  )
}
