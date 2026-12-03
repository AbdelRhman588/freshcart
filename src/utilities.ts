// import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers";





// export  async function getMyToken(){

//     const cookie = await cookies();
//      const myToken  = cookie.get("next-auth.session-token")?.value;
//     const decodedToken = await decode({ token : myToken , secret : process.env.NEXTAUTH_SECRET!});
    
//     const token = decodedToken?.accessToken;
//     return token;
// }
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getMyToken() {
  const cookieStore = await cookies();


  const rawToken =
    cookieStore.get("__Secure-next-auth.session-token")?.value ||
    cookieStore.get("next-auth.session-token")?.value;

  if (!rawToken) return null;

  const decoded = await decode({
    token: rawToken,
    secret: process.env.NEXTAUTH_SECRET!,
  });

  return decoded?.token ?? null;
}
