// 
"use client"
import { createContext, useEffect, useState } from "react";
import { getLoggedUserCard } from "@/actions/cart.actions";

type CartContextType = {
  numberOfCartItems: number;
  setNumberOfCartItems: (n: number) => void;
};

export const CartContext = createContext<CartContextType>({
  numberOfCartItems: 0,
  setNumberOfCartItems: () => {},
});

export default function CartContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [numberOfCartItems, setNumberOfCartItems] = useState(0);

  async function getUserCart() {
    try {
      const res = await getLoggedUserCard();

      if (res?.status === "success" && res?.data?.products) {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        setNumberOfCartItems(sum);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItems, setNumberOfCartItems }}>
      {children}
    </CartContext.Provider>
  );
}
