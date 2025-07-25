import { CustomRequest } from "@/types/CustomRequest";
import { Request, Response } from "express";
class AnswerController{

    async createAnswer(req: CustomRequest, res: Response){
const user = req.user; 
      const { question_id, content } = req.body;
    }
}
export default new AnswerController();