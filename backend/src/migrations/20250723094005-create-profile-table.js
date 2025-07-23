'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
  
      await queryInterface.createTable('user_profile', { 
          id: {
        type: Sequelize.UUID,
        primaryKey: true,
        allowNull: false,
      },
       user_id: {
        type:  Sequelize.UUID,
        unique: true,
        allowNull: false,
      },
      bio: {
        type:  Sequelize.TEXT,
        allowNull: true,
      },
      img_url: {
        type:  Sequelize.STRING,
        allowNull: true,
      },
       created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      deleted_at: {
        allowNull: true,
        type: Sequelize.DATE,
      }
       });
     
  },

  async down (queryInterface, Sequelize) {
  
      await queryInterface.dropTable('user_profile');
     
  }
};
