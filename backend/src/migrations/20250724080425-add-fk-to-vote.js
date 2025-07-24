'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   
      await queryInterface.addConstraint('votes', { 
          fields: ["user_id"],
      type: "foreign key",
      name: "fk_votes_user_id",
      references: {
        table: "users",
        field: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
       });
     
  },

  async down (queryInterface, Sequelize) {
  
      await queryInterface.removeConstraint('votes', "fk_votes_user_id");
     
  }
};
