import db from "@/model";
import adminRepository from "./admin.repository";

class AdminService {
  async getAdmindata() {
    const [totalUsers, totalQuestions, totalAnswers, closedQuestions] =
      await Promise.all([
        db.User.count(),
        db.Question.count(),
        db.Answer.count(),
        db.Question.count({ where: { is_closed: true } }),
      ]);

    return { totalUsers, totalQuestions, totalAnswers, closedQuestions };
  }

  async getRecentyRegiteredUsers() {
    const users = await adminRepository.findAll({
      attributes: ["id", "name", "email", "createdAt"],
      order: [["createdAt", "DESC"]],
      limit: 5,
    });
    return users;
  }

  async allUsers(page: number, limit: number) {
    const offset = (page - 1) * limit;

    const result = await adminRepository.findAndCountAll({
      limit,
      offset,
      include: [
        {
          model: db.Role,
          attributes: ["name"],
          where: { name: "user" },
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    const totalPages = Math.ceil(result.count / limit);

    return {
      users: result.rows,
      pagination: {
        total: result.count,
        page,
        limit,
        totalPages,
      },
    };
  }

  async blockUser(user_id: string){
    const user = await adminRepository.findByPk(user_id);
    user.is_block = !user.is_block;
    await user.save();
  }
}

export default new AdminService();
