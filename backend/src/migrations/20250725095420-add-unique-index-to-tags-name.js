"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addIndex("tags", {
      name: "unique_lowercase_tag_name",
      unique: true,
      fields: [Sequelize.literal("LOWER(name)")],
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeIndex("tags", "unique_lowercase_tag_name");
  },
};
