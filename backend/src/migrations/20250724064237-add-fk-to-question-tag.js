'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   
      await queryInterface.addConstraint('question_tags', { 
         fields: ["question_id"],
      type: "foreign key",
      name: "fk_question_tags_question_id",
      references: {
        table: "questions",
        field: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
       });

        await queryInterface.addConstraint('question_tags', { 
         fields: ["tag_id"],
      type: "foreign key",
      name: "fk_question_tags_tag_id",
      references: {
        table: "tags",
        field: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
       });
     
  },

  async down (queryInterface, Sequelize) {
   
      await queryInterface.removeConstraint('question_tags',"fk_question_tags_question_id");
      await queryInterface.removeConstraint('question_tags',"fk_question_tags_tag_id");
     
  }
};
