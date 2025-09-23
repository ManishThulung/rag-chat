import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      // role: string;
      // jwtToken: string;
      // memberships: NonNullable<UserSessionFromDB>["memberships"];
      // phone: string | undefined;
    } & DefaultSession["user"];
  }
}
