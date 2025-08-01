"use strict";
const bcrypt = require("bcrypt");
const roleIds = require("../constants/roleIds");
const { v4: uuidv4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const password = await bcrypt.hash("1234", 10);
    const adminId = uuidv4();

    await queryInterface.bulkInsert("users", [
      {
        id: adminId,
        name: "Admin",
        email: "admin@gmail.com",
        password,
        role_id: roleIds.role_ids.adminId,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);

    await queryInterface.bulkInsert("user_profile", [
      {
        id: uuidv4(),
        user_id: adminId,
        bio: "Admin user of the platform",
        img_url: "https://res.cloudinary.com/dq7u7mngz/image/upload/v1753258953/rider_hnl3e0.png", 
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("user_profile", null, {});
    await queryInterface.bulkDelete("users", { email: "admin@gmail.com" }, {});
  },
};
