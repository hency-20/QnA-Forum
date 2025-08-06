import { Request, Response } from "express";
import adminService from "./admin.service";
import { errorResponse, successResponse } from "@/utils/response";
import adminRepository from "./admin.repository";
class AdminController {
  async getDashboardData(req: Request, res: Response) {
    try {
      const [adminStates, recentUsers] = await Promise.all([
        adminService.getAdmindata(),
        adminService.getRecentyRegiteredUsers(),
      ]);

      return successResponse(
        res,
        { ...adminStates, recentUsers },
        "Admin Dashboard data fetched successfully"
      );
    } catch (err) {
      return errorResponse(res, err, "Failed to fetch admin dashboard data");
    }
  }

  async getAllUsers(req: Request, res: Response){
    try{
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 5;

        const result = await adminService.allUsers(page, limit);

        return successResponse(res, result, "All users fetched successfully")
    }catch(err){
        return errorResponse(res, err, "Failes to fetch users");
    }
  }

  async blockUser(req: Request, res: Response){
    try{
        const {id} = req.params;

        await adminService.blockUser(id);
        
         return successResponse(res,"", "User blocked/unblocked suceesfully" )
    }catch(err){
        return errorResponse(res, err, "Failed in block user")
    }
  }
}

export default new AdminController();
