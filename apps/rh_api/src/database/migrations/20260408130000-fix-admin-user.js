'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Update the primary admin user with correct username (lowercase), new password hash, and confirm email
    await queryInterface.bulkUpdate('users', 
      {
        username: 'admin',
        password_hash: '$2b$10$Ozz5YPxFH99JYqcRi7qGM.JTFZ.mmQ0hEIcR6V2mFLnc67MQhL5fe',
        email_confirmed: true
      },
      { email: 'admin@rh-consulting.com' }
    );
  },

  async down(queryInterface, Sequelize) {
  }
};
