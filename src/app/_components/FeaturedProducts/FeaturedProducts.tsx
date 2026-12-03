
import { getAllProducts } from '@/api/services/routemisr.service';
import React from 'react'
import ProductCard from '../ProductCard/ProductCard';
import Link from 'next/link';



export default async function FeaturedProducts() {
 const allProducts = await getAllProducts();
  return <>

<h1 className="text-4xl font-bold w-[90%] border-s-8 border-[#16A34A] mx-auto ps-2" > Featured <span className="text-[#16A34A]">Products</span></h1>


  <div className= "w-[90%] mx-auto my-8 flex flex-wrap"   >

  {allProducts?.map((product) => 
  <Link  key={product.id} href={`/productdetails/${product.id}`}  className="p-3 w-full lg:w-1/4  xl:1/5   hover:-translate-y-[2px] shadow-lg relative">  <ProductCard  product={product}  />
  
  </Link>


  )}


  </div>


  </>
}
