import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "";

export const generateToken = (payload: any): string => {
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "60m" });
  return token;
};

export const verifyToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    return { error: error };
  }
};
