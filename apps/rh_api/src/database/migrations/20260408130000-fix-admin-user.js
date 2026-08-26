'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Update the primary admin user with correct username (lowercase) and new password hash
    await queryInterface.bulkUpdate('users', 
      {
        username: 'admin',
        password_hash: '$2b$10$7rNavB3YAZHLNGBD.GrUiekzfhOB9/1TyojUYqvi0QdbDyJExYa/q'
      },
      { email: 'admin@rh-consulting.com' }
    );
  },

  async down(queryInterface, Sequelize) {
  }
};
