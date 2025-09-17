import * as z from "zod";

export const registrationSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "Full name must be at least 2 characters.",
    })
    .trim()
    .regex(
      //older regex that only allowed letters and spaces
      // /^[A-Za-z\s]+$/,
      /^[A-Za-z]+(?:[ .'-][A-Za-z]+)*$/,
      {
        message: "Invalid Name.",
      }
    ),

  email: z
    .string()
    .regex(
      /^(?!.*\.\.)([a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*)@((?!-)[A-Za-z]+(?<!-)\.)+[A-Za-z]{2,}$/,
      { message: "Please enter a valid email address." }
    ),
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters.",
    })
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
    ),
});
export type RegistrationData = z.infer<typeof registrationSchema>;

export const loginSchema = z.object({
  email: z.string(),
  password: z.string().min(8, {
    message: "Invalid password",
  }),
});
export type LoginFormData = z.infer<typeof loginSchema>;
