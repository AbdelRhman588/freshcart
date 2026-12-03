import React from 'react'
import { ProductType } from '@/api/types/product.type';
import { FaRegStar } from "react-icons/fa";
import { Button } from '@/components/ui/button';
import { getSingleProduct } from '@/api/services/routemisr.service';
import AddBtn from '@/app/_components/AddBtn/AddBtn';
export default async function ProductDetails(props: { params: Promise<{ id: string }>;
 }) {

  const params = await props.params;
  const id = params.id;




   const myProduct =  await getSingleProduct(id)

  return (
    <div className=" w-[80%] mx-auto my-4 py-4 flex">
   <div className="w-1/4 p-4"><img src={myProduct?.imageCover} alt={myProduct?.title}  className="w-full" />
  <div className="flex flex-wrap">
    {myProduct?.images.map((src) => <div key={src} className="w-1/3 my-2">
      <img src={src} alt ={src}/>
    </div> )}
  </div>
</div>
   <div className="w-1/5">
   <h2 className="font-bold text-2xl">{myProduct?.title}</h2>
   <h2 className="my-5 font-bold">{myProduct?.description}</h2>
   <div className= "flex gap-3 items-center">
<span>Price</span>
<span className="text-[#16A34A] font-bold text-lg">{myProduct?.priceAfterDiscount}EG</span>
<span className = "text-sm text-slate-600 line-through">{myProduct?.price}EG</span>
</div>
<div className="rate flex items-center gap-2   " >
  <FaRegStar className='text-yellow-500' />
  <FaRegStar   className='text-yellow-500'  />
  {myProduct?.ratingsAverage}
{`(  ${myProduct?.ratingsQuantity})`} reviews
  </div> 
  <AddBtn  id={id} classes=" rounded-flg w-[300%] p-4 text-xl my-4 cursor-pointer bg-[#16A34A]" word= "Add To Card"/>
   </div>
    </div>
  )
}
