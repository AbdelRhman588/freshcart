// import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers";





// export  async function getMyToken(){

//     const cookie = await cookies();
//      const myToken  = cookie.get("next-auth.session-token")?.value;
//     const decodedToken = await decode({ token : myToken , secret : process.env.NEXTAUTH_SECRET!});
    
//     const token = decodedToken?.accessToken;
//     return token;
// }
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {
  const cookie = await cookies();

  // على Vercel (https) الاسم بيبقى __Secure-..، ومحلياً (http) من غير __Secure-
  const myToken =
    cookie.get("__Secure-next-auth.session-token")?.value ||
    cookie.get("next-auth.session-token")?.value;

  if (!myToken) return null;

  const decodedToken = await decode({
    token: myToken,
    secret: process.env.NEXTAUTH_SECRET!,
  });

  const token = decodedToken?.accessToken;
  return token ?? null;
}
