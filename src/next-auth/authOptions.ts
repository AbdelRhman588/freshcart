import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Facebook from "next-auth/providers/facebook";
import Instagram from "next-auth/providers/instagram";
import {jwtDecode} from "jwt-decode";


export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      // name of button
      name: "login button",

      // inputs info
      credentials: {
        email: {
          label: "email",
          type: "email",
          placeholder: "example@example.com",
        },
        password: {
          label: "password",
          type: "password",
          placeholder: "*****",
        },
      },

      async authorize(credentials, req) {
        // will call when we click login
        // call api
        // credentials ==> form values
        // success ? ==> return user object
        // error ? ==> return null / false

        try {
          const res = await fetch(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            {
              method: "POST",
              body: JSON.stringify({
                email: credentials?.email,
                password: credentials?.password,
              }),
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          const result = await res.json();

          if (!res.ok) {
            throw new Error(result.message || "can't login");
          }

          console.log("authurize", result); // data from BE =======> save token


          
          const jwt: {id : string} =  jwtDecode( result.token)
          return {
            id:jwt?.id,
            name: result.user?.name,
            email: result.user?.email,
            accessToken: result.token,
          };
        } catch (err) {
          console.log("error authurize", err);
          throw new Error((err as Error).message || "can't login");
        }
      },
    }),

    // لو هتشغل Facebook أو Instagram ضيف إعداداتهم هنا، أو شيلهم لو مش محتاجهم دلوقتي
    // Facebook({ clientId: process.env.FACEBOOK_CLIENT_ID!, clientSecret: process.env.FACEBOOK_CLIENT_SECRET! }),
    // Instagram({ clientId: process.env.INSTAGRAM_CLIENT_ID!, clientSecret: process.env.INSTAGRAM_CLIENT_SECRET! }),
  ],

callbacks: {
  jwt({ token, user }) {
    if (user) {
      token.accessToken = user.accessToken;
      token.id = user.id;
    }

    return token;
  },

  session({ token, session }) {
    session.id = token.id;

    return session;
  },
},



  pages: {
    signIn: "/login",
  },
};
