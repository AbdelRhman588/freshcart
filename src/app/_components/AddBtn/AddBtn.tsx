
"use client"

import React, { useContext } from 'react'
import { Button } from '@/components/ui/button';
import { addToCart } from '@/actions/cart.actions';
import { toast } from "sonner";
import { CartContext } from '@/context/CartContext'

export default function AddBtn(
  { classes, word , id}: 
  { classes?: string, word?: string   , id: string }) {


const { numberOfCartItems, setNumberOfCartItems } = useContext(CartContext);







   async function AddProduct() {

   const res = await addToCart(id);
   if (res.status === "success"){
    toast.success(res.message , {
      position : "top-center" , duration :2000
    });
    setNumberOfCartItems(numberOfCartItems + 1);
   }else{
     toast.error(res.message , {
      position : "top-center" , duration :2000
   })
  }
  }




  return (
    <Button
      onClick={(e) => {
        e.preventDefault();
        AddProduct();
      }}
      className={`size-10 rounded-full bg-[#16A34A] text-3xl cursor-pointer ${classes || ""}`}
    >
      {word || "+"}
    </Button>
  );
}
