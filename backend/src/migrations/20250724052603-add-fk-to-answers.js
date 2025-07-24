'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
     await queryInterface.addConstraint('answers', { 
      
      fields: ["question_id"],
      type: "foreign key",
      name: "fk_answers_question_id",
      references: {
        table: "questions",
        field: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
      });
     

       await queryInterface.addConstraint('answers', { 
      
      fields: ["user_id"],
      type: "foreign key",
      name: "fk_answers_user_id",
      references: {
        table: "users",
        field: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
      });
     
  },

  async down (queryInterface, Sequelize) {
    
      await queryInterface.removeConstraint('answers',  "fk_answers_question_id");
      await queryInterface.removeConstraint('answers',  "fk_answers_user_id");
     
  }
};
