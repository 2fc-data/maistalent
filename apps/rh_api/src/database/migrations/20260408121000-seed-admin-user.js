'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Primary admin is already seeded in the initial seed-initial-data migration.
    // This step is kept as a dummy migration to preserve file structure.
  },

  async down(queryInterface, Sequelize) {
    // Nothing to revert
  }
};
