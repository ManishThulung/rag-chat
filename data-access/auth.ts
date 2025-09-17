"use server";

import bcrypt from "bcrypt";
import { RegistrationData, registrationSchema } from "@/schema/auth";
import { prisma } from "@/prisma/db";
import { Prisma } from "@prisma/client";

export const registerUser = async (payload: RegistrationData) => {
  const { data, success } = registrationSchema.safeParse(payload);
  if (!success) {
    return {
      message: "bad request.",
      data: null,
      status: 401,
      success: false,
    };
  }

  try {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    await prisma.user.create({
      data: {
        name: data.name,
        password: hashedPassword,
        email: data.email.toLowerCase(),
      },
    });
    return {
      message: "User registerd successfully. Please login.",
      data: null,
      status: 201,
      success: true,
    };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return {
          message: "User already exist. Please login instead.",
          data: null,
          status: 401,
          success: false,
        };
      }
    }
    return {
      message: "Registration failed. Please try again.",
      data: null,
      status: 500,
      success: false,
    };
  }
};
