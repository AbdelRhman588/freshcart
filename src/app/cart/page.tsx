"use client"

import React, { useContext, useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHead,
  TableRow,
} from "@/components/ui/table"
import { ClearAllProducts, getLoggedUserCard, RemoveProductFromCart, updataProductQuantity } from '@/actions/cart.actions'
import { toast } from 'sonner'
import { ImSpinner9 } from "react-icons/im";
import { Button } from '@/components/ui/button'
import { cartData } from '@/types/cart.type'
import {CartContext} from '@/context/CartContext'
import Link from 'next/link'



interface CartProduct {
  _id: string
  count: number
  price: number
  product: {
    _id: string
    title: string
    imageCover: string
  }
}

interface CartDetails {
  products: CartProduct[]
  totalCartPrice: number
}

export default function Cart() {
  const [productsDetails, setProductsDetails] = React.useState<cartData | null>(null)
  const [disabledUpdate, setdisabledUpdate] = React.useState(false)
  const [updataLoading, setupdataLoading] = React.useState(false)
 const [currentId, setCurrentId] = React.useState<string | null>(null)
const [removeDisabled, setRemoveDisabled] = React.useState(false)
const { numberOfCartItems, setNumberOfCartItems } = useContext(CartContext);
const [cartId  , setCartId]  = React.useState("")

  async function getUserCart() {
    const res = await getLoggedUserCard()
 



    if (res?.status === "success") {
      setProductsDetails(res.data)
         setCartId(res.cartId)
    }
  }

  async function updateProduct(id: string, newCount: number , sign:string ) {
    setdisabledUpdate(true)
    setupdataLoading(true)
    setCurrentId(id)
    const res = await updataProductQuantity(id, newCount)

    if (res?.status === "success") {
      toast.success(res.message, {
        position: "top-center",
        duration: 2000
      })
 if(sign === "+"){
        setNumberOfCartItems(numberOfCartItems + 1 );
 }else{
  setNumberOfCartItems(numberOfCartItems - 1 );
 }
setdisabledUpdate(false)
setupdataLoading(false)
      setProductsDetails(res.data)
    } else {
      toast.error(res?.message, {
        position: "top-center",
        duration: 2000
      })
          
      setdisabledUpdate(false)
      setupdataLoading(false)
    }
  }
  
async function removeProduct(id: string, count :number) {
 const res = await RemoveProductFromCart(id)
 if (res?.status === "success") {
  toast.success(res.message, { position: "top-center", duration: 2000 })
  setProductsDetails(res.data)
  setRemoveDisabled(false)
  setNumberOfCartItems(numberOfCartItems - count);
}else {
  toast.error(res?.message, { position: "top-center", duration: 2000 })
  setRemoveDisabled(false)
}
}

async function removeAllProducts() {
 const res = await ClearAllProducts()
setProductsDetails(res.data)
 if (res?.status === "success") {
  toast.success(res.message, { position: "top-center", duration: 2000 })
  setNumberOfCartItems(0);
 }else {
  toast.error(res?.message, { position: "top-center", duration: 2000 })
 }
}


  useEffect(() => {
    getUserCart()
  }, [])


if(!productsDetails){
return <div className=' flex h-screen my-20 justify-center font-bold text-4xl'>Loading.... </div>
}


  return (
    <>
      {productsDetails?.products ? productsDetails.products.length > 0 && (
        <section className="w-[80%] mx-auto my-12">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {productsDetails.products.map((product) => (
                <TableRow key={product._id}>
                  <TableCell>
                    <img
                      src={product.product.imageCover}
                      alt={product.product.title}
                      className="h-16 w-16 object-cover"
                    />
                  </TableCell>

                  <TableCell>{product.product.title}</TableCell>
                 

                  <TableCell>
                    <div className="flex disabled:bg-slate-700 disabled:text-white  disabled:cursor-not-allowed   gap-2 py-2 items-center">
                      <button
                      disabled={disabledUpdate }
                        onClick={() => updateProduct(product.product._id, product.count - 1 ,"-")}

                        className="cursor-pointer disabled:bg-slate-700  disabled:text-white  disabled:cursor-not-allowed   size-8 bg-slate-200 rounded-full disabled:opacity-50"
                      >
                        -
                      </button>

                      <div>
                     {updataLoading &&  product.product._id === currentId ? ( <ImSpinner9 className='animate-spin' />) : (  product.count) }
                      </div>
                      <button
                      disabled={disabledUpdate }
                        onClick={() => updateProduct(product.product._id, product.count + 1 ,"+")}
                        className="cursor-pointer size-8 bg-slate-200 rounded-full"
                      >
                        +
                      </button>
                    </div>
                  </TableCell>

                  <TableCell>{product.price}</TableCell>
                  <TableCell>{product.price * product.count}</TableCell>
                   <TableCell>
                    <Button
                    onClick={() => removeProduct(product.product._id , product.count)}   className='cursor-pointer rounded disabled:bg-red-600 disabled:cursor-not-allowed '
                    disabled={removeDisabled}
                   >Remove</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex bg-slate-200 rounded-lg items-center my-6 justify-between mb-16 text-2xl">
            <span>Total Cart price</span>
            <span className="text-emerald-500 font-bold">
              {productsDetails.totalCartPrice}$
            </span>
          </div>
          
          <div
          className='flex justify-end'>
            <Button
            onClick={() => removeAllProducts()}
            
           className=' rounded-sm cursor-pointer bg-red-600'> Clear All Product
            </Button>
            <Link href={`/checkout/${cartId}`}>
              <Button className="rounded-sm cursor-pointer bg-blue-600">
                Checkout Now
              </Button>
            </Link>
          </div>
        </section>
      ) : <div className=' flex h-screen my-20 justify-center font-bold text-4xl'> No Item To Show! </div>
      } 
    </>
  )
}