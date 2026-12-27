'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Add OAuth fields
    await queryInterface.addColumn('users', 'linkedin_id', {
      type: Sequelize.STRING(255),
      allowNull: true,
      unique: true,
    });

    await queryInterface.addColumn('users', 'google_id', {
      type: Sequelize.STRING(255),
      allowNull: true,
      unique: true,
    });

    await queryInterface.addColumn('users', 'provider', {
      type: Sequelize.ENUM('local', 'google', 'linkedin'),
      allowNull: false,
      defaultValue: 'local',
    });

    await queryInterface.addColumn('users', 'provider_id', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });

    // Add email_confirmed field
    await queryInterface.addColumn('users', 'email_confirmed', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    });

    // Make password_hash nullable (OAuth users won't have one)
    await queryInterface.changeColumn('users', 'password_hash', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });

    // Make document nullable (OAuth users won't have CPF/CNPJ)
    await queryInterface.changeColumn('users', 'document', {
      type: Sequelize.STRING(20),
      allowNull: true,
    });

    // Add indexes
    await queryInterface.addIndex('users', ['google_id'], { unique: true });
    await queryInterface.addIndex('users', ['provider']);
    await queryInterface.addIndex('users', ['email_confirmed']);

    // Confirm the primary admin email (column didn't exist yet when fix-admin-user ran)
    await queryInterface.bulkUpdate(
      'users',
      { email_confirmed: true },
      { email: 'admin@rh-consulting.com' }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeIndex('users', ['google_id']);
    await queryInterface.removeIndex('users', ['provider']);
    await queryInterface.removeIndex('users', ['email_confirmed']);

    await queryInterface.removeColumn('users', 'linkedin_id');
    await queryInterface.removeColumn('users', 'google_id');
    await queryInterface.removeColumn('users', 'provider');
    await queryInterface.removeColumn('users', 'provider_id');
    await queryInterface.removeColumn('users', 'email_confirmed');

    // Revert password_hash and document to NOT NULL
    await queryInterface.changeColumn('users', 'password_hash', {
      type: Sequelize.STRING(255),
      allowNull: false,
    });

    await queryInterface.changeColumn('users', 'document', {
      type: Sequelize.STRING(20),
      allowNull: false,
    });
  },
};
