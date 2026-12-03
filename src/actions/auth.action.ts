"use server"
import { LoginType, RegisterschemaType } from "@/schemas/auth.schema";
import { cookies } from "next/headers";


 export async function UserRegister(data :RegisterschemaType ) {    try {
 const res =  await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup` ,{
  method : "Post" , 
  body : JSON.stringify (data)  ,
  headers : {"content-type" : "application/json"}
 }
);
const result = await res.json();

return res.ok
}
catch(err) {



}
 }


export async function UserLogin(data: LoginType) {
}