import { Request, Response } from "express";
import authService from "./auth.service";
import { errorResponse, successResponse } from "@/utils/response";
class AuthController{
    async signup(req:Request, res:Response){
        try{
            const result = await authService.signup(req.body);
            successResponse(res,result,"User Created Successfully")
        }catch(error){
            errorResponse(res,error,"Something Went worng")
        }
    }


    async login(req: Request, res: Response){
        try{
             const result = await authService.login(req.body);
            successResponse(res,result,"User login Successfully")
        }catch(error){
            errorResponse(res,error,"Invalid Credential")
        }
    }
}

export default new AuthController();