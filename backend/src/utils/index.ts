import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const hashPassword = async (plainPassword: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plainPassword, salt);
};

export const comparePassword = async (
  plainPassword: string,
  hashedPassword: string
) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};


export const generateToken = async (payload: object) => {
     const secret = process.env.JWT_SECRET!;
  const expiresIn = "1y";

  return jwt.sign(payload,secret,{expiresIn})
}