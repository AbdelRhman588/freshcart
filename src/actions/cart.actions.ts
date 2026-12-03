// "use server";

// import { getMyToken } from "@/utilities";
// import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers";


//  export async function addToCart(productId : string){
// try{
    
// const token = await  getMyToken();

// if(!token) throw new Error("Please login first");

// const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart` , {
//     method : "POST",
//     headers : {
//         token : token as string ,
//         "content-type" : "application/json",

// },

// body : JSON.stringify(  {   productId : productId })
// })

// const data = await res.json();
// return data;

// }
// catch(err)
// {
//   return err;
// }

// }

//  export async function getLoggedUserCard(){

// const token = await  getMyToken();

// // if(!token) throw new Error("Please login first");

// const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart` , {
//     method : "GET",
//     headers : {
//         token : token as string ,
//         "content-type" : "application/json",

// },
// });

// const data = await res.json();
// return data;

// }

//  export async function updataProductQuantity(productId:string , count: number  ){

// const token = await  getMyToken();

// if(!token) throw new Error("Please login first");

// const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}` , {
//     method : "PUT",
//     headers : {
//         token : token as string ,
//         "content-type" : "application/json",

// },
// body : JSON.stringify(  { count : count  })
// });

// const data = await res.json();
// return data;

// }

//  export async function RemoveProductFromCart(productId:string ){

// const token = await  getMyToken();

// if(!token) throw new Error("Please login first");

// const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}` , {
//     method : "DELETE",
//     headers : {
//         token : token as string ,
//         "content-type" : "application/json",

// },

// });

// const data = await res.json();
// return data;

// }

//  export async function ClearAllProducts( ){

// const token = await  getMyToken();

// if(!token) throw new Error("Please login first");

// const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart` , {
//     method : "DELETE",
//     headers : {
//         token : token as string ,
//         "content-type" : "application/json",

// },

// });

// const data = await res.json();
// return data;

// }


// export async function getAllOrders() {
//   try {
//     const token = await getMyToken();

//     if (!token) throw new Error("Please login first");

//     const res = await fetch(
//       "https://ecommerce.routemisr.com/api/v1/orders/",
//       {
//         method: "GET",
//         headers: {
//           token: token as string,
//         },
//         cache: "no-store",
//       }
//     );

//     const data = await res.json();
//     return data;

//   } catch (err) {
//     return {
//       status: "error",
//       message: err instanceof Error ? err.message : "Something went wrong",
//     };
//   }
// }

"use server";

import { getMyToken } from "@/utilities";

const BASE = "https://ecommerce.routemisr.com/api";

function errorResult(err: unknown) {
  return {
    status: "error",
    message: err instanceof Error ? err.message : "Something went wrong",
  };
}

async function authFetch(url: string, init: RequestInit = {}) {
  const token = await getMyToken();
  if (!token) {
    return { status: "error", message: "Please login first" };
  }

  const res = await fetch(url, {
    ...init,
    headers: {
      token: token as string,
      "content-type": "application/json",
    },
    cache: "no-store",
  });

  return await res.json();
}

export async function addToCart(productId: string) {
  try {
    return await authFetch(`${BASE}/v2/cart`, {
      method: "POST",
      body: JSON.stringify({ productId }),
    });
  } catch (err) {
    return errorResult(err);
  }
}

export async function getLoggedUserCard() {
  try {
    return await authFetch(`${BASE}/v2/cart`, { method: "GET" });
  } catch (err) {
    return errorResult(err);
  }
}

export async function updataProductQuantity(productId: string, count: number) {
  try {
    return await authFetch(`${BASE}/v2/cart/${productId}`, {
      method: "PUT",
      body: JSON.stringify({ count }),
    });
  } catch (err) {
    return errorResult(err);
  }
}

export async function RemoveProductFromCart(productId: string) {
  try {
    return await authFetch(`${BASE}/v2/cart/${productId}`, {
      method: "DELETE",
    });
  } catch (err) {
    return errorResult(err);
  }
}

export async function ClearAllProducts() {
  try {
    return await authFetch(`${BASE}/v2/cart`, { method: "DELETE" });
  } catch (err) {
    return errorResult(err);
  }
}

export async function getAllOrders() {
  try {
    return await authFetch(`${BASE}/v1/orders/`, { method: "GET" });
  } catch (err) {
    return errorResult(err);
  }
}
