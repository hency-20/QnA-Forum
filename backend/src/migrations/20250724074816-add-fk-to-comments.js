'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
  
      await queryInterface.addConstraint('comments', { 
         fields: ["user_id"],
      type: "foreign key",
      name: "fk_comments_user_id",
      references: {
        table: "users",
        field: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
       });
     
  },

  async down (queryInterface, Sequelize) {
   
      await queryInterface.removeConstraint('comments', "fk_comments_user_id");
     
  }
};
