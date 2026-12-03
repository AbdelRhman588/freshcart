"use server"

import { getMyToken } from "@/utilities"
import { CheckoutSchemaType } from '@/schemas/checkout.schema'


export async function onlinePayment(productId: string, url: string = process.env.NEXTAUTH_URL!  , formValues: CheckoutSchemaType) {
  const token = await getMyToken()
  if (!token) {
    throw new Error("Login First")
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${productId}?url=${encodeURIComponent(url)}`,
    {
      method: "POST",
      headers: {
        token: String(token),
        "content-type": "application/json",
      },
      body: JSON.stringify({ shippingAddress: formValues }),
    }
  );

  const data = await res.json();
  return data;


}