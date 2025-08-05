import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Request, Response } from "express";
import userService from "./user.service";
import { io } from "@/server";
class UserController {
  async getUser(req: CustomRequest, res: Response) {
    try {
      const user_id = req.user?.id;

      if (!user_id) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }

      const user = await userService.getProfile(user_id);

      successResponse(res, user, "user data fetched successfully");
    } catch (err) {
      return errorResponse(res, err, "User is not fetched");
    }
  }

  async updateProfile(req: CustomRequest, res: Response) {
    try {
      const { name, bio } = req.body;
      const user_id = req.user?.id;
      const img_url = req.file?.path || undefined;

      if (!user_id) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }

      const updatedUser = await userService.updateProfile({
        user_id,
        name,
        bio,
        img_url,
      });

      return successResponse(res, updatedUser, "user updated succesfully");
    } catch (err) {
      return errorResponse(res, err, "error in update user");
    }
  }

  async closeQuestion(req: CustomRequest, res: Response) {
    try {
      const questionId = req.params.id;
      const userId = req.user?.id;
      if (!userId) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }
      const result = await userService.closeQuestion(userId, questionId);

      io.emit("close-question", { questionId });
      return successResponse(res, result, "Question closed successfully");
    } catch (err) {
      errorResponse(res, err, "Failed to close question");
    }
  }

  async getMyQuestions(req: CustomRequest, res: Response) {
    try {
      const user_id = req.user?.id;

      if (!user_id) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }

      const question = await userService.getMyQuestions(user_id);
      return successResponse(res, question, "Fetched your questions");
    } catch (err) {
      return errorResponse(res, err, "Failed to fetch your questions");
    }
  }

  async getDashboardStates(req: CustomRequest, res: Response) {
    try {
      const user_id = req.user?.id;
      if (!user_id) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }
      const data = await userService.getDashboardStates(user_id);
      return successResponse(res, data, "dashboard state fetched");
    } catch (err) {
      errorResponse(res, err, "Error getting dashboard stats");
    }
  }
}

export default new UserController();
