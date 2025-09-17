import { generateToken } from "@/lib/jwt";
import { prisma } from "@/prisma/db";
import { loginSchema } from "@/schema/auth";
import { compare } from "bcrypt";
import { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const emailProvider = CredentialsProvider({
  name: "Credentials",
  credentials: {
    email: {},
    password: {},
  },
  async authorize(credentials) {
    const { email, password } = credentials!;
    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
      throw new Error("Invalid input");
    }

    try {
      const user = await prisma.user.findUnique({
        where: { email: result.data.email.toLowerCase() },
      });

      if (!user || !(await compare(result.data.password, user.password!))) {
        return null;
      }

      const jwt = generateToken({
        id: user.id,
        name: user.name,
        email: user.email,
      });

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        token: jwt,
      };
    } catch (error) {
      console.error(error);
      return null;
    }
  },
});

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    emailProvider,
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.uid = user.id;
        token.jwtToken = (user as any).token;
        token.email = user.email;
        token.name = user.name;
        token.image = user.image;
      }

      return token;
    },
    session: async ({ session, token }) => {
      if (session.user) {
        (session.user as any).id = token.uid as string;
        session.user.email = token.email as string;
        session.user.image = token.image as string;
        session.user.name = token.name as string;
      }
      return session;
    },
    async signIn({ user, account }) {
      if (account && account.provider === "google" && user) {
        const userData = await prisma.user.findUnique({
          where: { email: user.email?.toLowerCase() },
        });

        if (!userData) {
          const newUser = await prisma.user.create({
            data: {
              name: user.name!,
              email: user.email!.toLowerCase(),
              // image: user.image,
              // platform: Oauthplatform.Google,
            },
          });
          if (newUser) {
            user.id = newUser.id;
            // (user as any).role = newUser.role;
            // user.image = newUser.image;
            return true;
          }
        }
        if (userData && (await compare(user.email!, userData.password!))) {
          user.id = userData.id;
          // (user as any).role = userData.role;
          // user.image = userData.image;
          return true;
        }
      }
      return true; // Do different verification for other providers that don't have `email_verified`
    },
  },
};

export default NextAuth(authOptions);
