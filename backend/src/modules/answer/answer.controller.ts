import { CustomRequest } from "@/types/CustomRequest";
import { Request, Response } from "express";
import answerService from "./answer.service";
import { errorResponse, successResponse } from "@/utils/response";
class AnswerController{

    async createAnswer(req: CustomRequest, res: Response){

    try{
          const { question_id, content } = req.body;
 const userId = req.user?.id;

 if(!userId){
   return errorResponse(res, "Unauthorized", "User not logged in", 401);      
  
 }
      const answer = await answerService.addAnswer({question_id,userId,content});
      
      successResponse(res, answer, "answer added successfully!")
    }catch(error){
        errorResponse(res, error, "Internal server error")
    }
    } 
}
export default new AnswerController();