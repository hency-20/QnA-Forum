"use strict";
const bcrypt = require("bcrypt");
const roleIds = require("../constants/roleIds");
const { v4: uuidv4 } = require("uuid");
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const password = await bcrypt.hash("1234", 10);

    await queryInterface.bulkInsert("users", [
      {
        id: uuidv4(),
        name: "Admin",
        email: "admin@gmail.com",
        password,
        role_id: roleIds.role_ids.adminId,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", null, {});
  },
};
