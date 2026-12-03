import * as zod from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

 export const myRegisterSchema= zod.object({
  name : zod.string("name must be text").nonempty("name is required").min(3 , "min length is 3 chars").max(10 ," max length is 10 chars"),

 email :zod.string()
  .nonempty("email is required")
  .email("invalid email"),

 phone : zod.string()
  .nonempty("phone is required")
  .regex(/^01[0125][0-9]{8}$/, "invalid phone number"),

password:zod.string("").nonempty("password is requird").regex(
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])\S{6,}$/,
  "Password must contain uppercase, lowercase, number and at least 6 characters"
),

rePassword : zod.string().nonempty("rePassword is required")
}).refine ((object)  => {

  return object.password === object.rePassword 
} , {
  error :"password & rePassword not matched !" , path :['repassword']
})

 export type RegisterschemaType =zod.infer<typeof myRegisterSchema>







 export const LoginSchema= zod.object({
 
 email :zod.string()
  .nonempty("email is required")
  .email("invalid email"),


password:zod.string("").nonempty("password is requird").regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])\S{6,}$/ , "Checks that a password has a minimum of 6 characters, at least 1 uppercase letter, 1 lowercase letter, and 1 number with no spaces"),
})


 export type LoginType =zod.infer<typeof LoginSchema>
