'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Update the primary admin user with correct username (lowercase), new password hash, and confirm email
    const fields = {
      username: 'admin',
      password_hash: '$2b$10$Ozz5YPxFH99JYqcRi7qGM.JTFZ.mmQ0hEIcR6V2mFLnc67MQhL5fe',
    };

    // email_confirmed is only added later (20260710200000) — include it only if it already exists
    const table = await queryInterface.describeTable('users');
    if (table.email_confirmed) {
      fields.email_confirmed = true;
    }

    await queryInterface.bulkUpdate('users', fields, { email: 'admin@rh-consulting.com' });
  },

  async down(queryInterface, Sequelize) {
  }
};
