"use client"

import { Field, FieldError , FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm , Controller } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import * as zod from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import {toast} from "sonner";
import {useRouter} from "next/navigation";
import { LoginSchema , LoginType } from '@/schemas/auth.schema'
import { UserLogin } from '@/actions/auth.action'
 import {signIn}  from "next-auth/react"


export default function Login() {
    
  const router = useRouter()


const form = useForm<LoginType>( {
  defaultValues : { 
  email:"",
  password:"",
  },
  resolver : zodResolver(LoginSchema)
})
 
const {handleSubmit, control } = form 


async function mySubmit(data: LoginType) {
  try {
    const response = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    console.log("Login response:", response);

    if (response?.ok) {
      toast.success("Welcome Back ❤️", {
        duration: 3000,
        position: "top-center",
      });

      router.push("/");
      router.refresh();
    } else {
      toast.error(response?.error || "Invalid email or password", {
        duration: 3000,
        position: "top-center",
      });
    }
  } catch (error) {
    console.log(error);
    toast.error("Something went wrong!");
  }
}



  return <>
  <div className='w-1/2 mx-auto my-8 p-4'>
 
<form onSubmit={handleSubmit(mySubmit)} className=" flex flex-col gap-4">
 <h1 className="text-center font-bold text-4xl mb-6">
    Login To Our Fresh Cart Website 
  </h1>

<Controller
  name="email"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="emailInput">Email:</FieldLabel>
      <Input
      type = "email"
        {...field}
        id="emailInput"
        aria-invalid={fieldState.invalid}
        placeholder="Enter Your Email"
        autoComplete="off"
      />
  
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>

  
<Controller
  name="password"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="passwordInput">Password:</FieldLabel>
      <Input
      type ="password"
        {...field}
        id="passwordInput"
        aria-invalid={fieldState.invalid}
        placeholder="Enter Your Password"
        autoComplete="off"
      />
  
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>


<Button type="submit" className="w-full p-4 cursor-pointer font-bold text-lg" >Login Now</Button>
</form>



  </div>
  </>
}

