import { Request, Response } from "express";
import authService from "./auth.service";
import { errorResponse, successResponse } from "@/utils/response";
class AuthController {
  async signup(req: Request, res: Response) {
    try {
      const result = await authService.signup(req.body);
      console.log(result);

      successResponse(res, result, "User Created Successfully");
    } catch (error) {
      errorResponse(res, error, "Something Went worng");
    }
  }

  async login(req: Request, res: Response) {
    try {
      const result = await authService.login(req.body);

      res.cookie("token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
      });

      const { token, ...userWithoutToken } = result;
      successResponse(res, userWithoutToken, "User login Successfully");
    } catch (error) {
      errorResponse(res, error, "Invalid Credential");
    }
  }
}

export default new AuthController();
