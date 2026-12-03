
import NextAuth, { DefaultSession } from "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    id: string;
    name: string;
    email: string;
    accessToken: string;
  }

  interface Session {
    user: {
      id: string;
      accessToken: string;
    } & DefaultSession["user"];

    id: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    routeToken: string;
    id: string;
  }
}
