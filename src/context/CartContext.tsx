"use client"
import { createContext, ReactNode, useEffect, useState } from "react";
import { getLoggedUserCard } from '@/actions/cart.actions';
import { CartProduct } from "@/types/cart.type";

export const CartContext = createContext({numberOfCartItems: 0, setNumberOfCartItems(num: number){}});


export default function CartContextProvider({children} : {children:ReactNode}) {
    const [numberOfCartItems, setNumberOfCartItems] = useState(0);

    async function getUserCart() {

        try {
            const res = await getLoggedUserCard();

            let sum = 0;
            res.data.products.forEach((product : CartProduct) => {
                sum += product.count;
            });

            setNumberOfCartItems(sum);
        } catch (error : unknown) {
          if (error instanceof Error) {
            console.error("Error fetching user cart:", error.message);
          }
        }
    }

    useEffect(() => {
        getUserCart();
    }, []);

    return <CartContext.Provider value={{ numberOfCartItems, setNumberOfCartItems }}>
        {children}
    </CartContext.Provider>;
    }

