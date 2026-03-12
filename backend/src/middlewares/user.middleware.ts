import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse } from "@/utils/response";
import { Response, NextFunction } from "express";

export const isUser = (req: CustomRequest, res: Response, next: NextFunction) =>{
    if(req.user?.role !== "user"){
         return errorResponse(res, null, "Access denied: Users only", 403);}
         next();
}