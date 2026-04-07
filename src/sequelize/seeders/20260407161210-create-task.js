'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('task_managements', [
      {
        id: 1,
        title: "test title 1",
        description: 'ini adalah description minimal karakter 20',
        status: 'TODO',
        due_date: new Date(),
        assigned_to: 2,
        created_by: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 2,
        title: "test title 1",
        description: 'ini adalah description minimal karakter 20',
        status: 'TODO',
        due_date: new Date(),
        assigned_to: 2,
        created_by: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ])
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
