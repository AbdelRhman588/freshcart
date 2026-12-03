"use client"

import { Field, FieldDescription, FieldError , FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm , Controller } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import * as zod from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import {myRegisterSchema, RegisterschemaType} from "@/schemas/auth.schema"
import { UserRegister } from '@/actions/auth.action'
import {toast} from "sonner";
import {useRouter} from "next/navigation";
 


export default function Register() {
    
  const router = useRouter()


const form = useForm<RegisterschemaType>( {
  defaultValues : { 
  name:"",
  email:"",
  phone:"",
  password:"",
 rePassword:"",
  },
  resolver : zodResolver(myRegisterSchema)
})
 
const {register , handleSubmit, control } = form 
 
async  function mySubmit(data : RegisterschemaType){

const isRegisterSuccessfully = await UserRegister(data)
if(isRegisterSuccessfully){

toast.success("You Register Successfully ❤️"  , {duration : 3000 , position : "top-center"})

setTimeout(() => {
  router.push("/login")
}, 3000)

}else{

toast.error("We Can't Register Now!🔴 "  , {duration : 3000 , position : "top-center"})
}

}




  return <>
  <div className='w-1/2 mx-auto my-8 p-4'>
  <h1 className="text-center font-bold text-4xl mb-6">
    Register To Our Fresh Cart Website 
  </h1>
<form
  onSubmit={handleSubmit(
    mySubmit,
    (errors) => console.log("Validation Errors:", errors)
  )}
  className="flex flex-col gap-4"
>

<Controller
  name="name"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="nameInput">Name:</FieldLabel>
      <Input
      type = "text"
        {...field}
        id="nameInput"
        aria-invalid={fieldState.invalid}
        placeholder="Enter Your Name"
        autoComplete="off"
      />
  
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
<Controller
  name="email"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="emaiInput">Email:</FieldLabel>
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
  name="phone"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="phoneInput">Phone:</FieldLabel>
      <Input
      type ="tel"
        {...field}
        id="phoneInput"
        aria-invalid={fieldState.invalid}
        placeholder="Enter Your Phone"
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

<Controller
  name="rePassword"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="repasswordInput">Repassword:</FieldLabel>
      <Input
      type ="password"
        {...field}
        id="repasswordInput"
        aria-invalid={fieldState.invalid}
        placeholder="Enter Your Repassword"
        autoComplete="off"
      />
  
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>


<Button type="submit" className="w-full p-4 cursor-pointer font-bold text-lg" >Register Now</Button>
</form>



  </div>
  </>
}
