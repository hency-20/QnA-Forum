import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import { CustomRequest } from "@/types/CustomRequest";

export const authenticate = (req: CustomRequest, res: Response, next: NextFunction) => {
  const token = req.cookies.token;


  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);

    if (typeof decoded === "string") {
      return res.status(401).json({ message: "Invalid token payload" });
    }
   
    
     req.user = {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      role: decoded.role,
    };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};
