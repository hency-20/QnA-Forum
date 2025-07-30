import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Request, Response } from "express";
import userService from "./user.service";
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

     return successResponse(res, updatedUser, "user updated succesfully")
    } catch (err) {
      return errorResponse(res, err, "error in update user");
    }
  }
}

export default new UserController();
