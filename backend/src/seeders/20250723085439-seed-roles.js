"use strict";

const  roleIds  = require('../constants/roleIds');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const roles = [
      { id: roleIds.role_ids.adminId, name: "admin" },
      { id: roleIds.role_ids.userId, name: "user" },
    ];
    await queryInterface.bulkInsert("roles", roles);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("roles", null, {});
  },
};