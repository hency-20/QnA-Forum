// // import db from "@/models/index";
// // import { BaseRepository } from "@/baseRepostory/baseRepository";

// export class AuthLoginRepository {
//   userRepo = new BaseRepository<InstanceType<typeof db.User>>(db.User);
//   public async findByEmail(email: string) {
//     return await db.User.findOne({
//       where: { email, deleted_at: null },
//     });
//   }
// }
