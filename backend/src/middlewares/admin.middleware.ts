import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse } from "@/utils/response";
import { Response, NextFunction } from "express";

export const isAdmin = (req: CustomRequest, res: Response, next: NextFunction) =>{
    if(req.user?.role !== "admin"){
         return errorResponse(res, null, "Access denied: Admins only", 403);}
         next();
}