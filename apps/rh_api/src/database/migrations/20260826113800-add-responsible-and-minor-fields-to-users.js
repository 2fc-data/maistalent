'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableInfo = await queryInterface.describeTable('users');

    if (!tableInfo.responsible_id) {
      await queryInterface.addColumn('users', 'responsible_id', {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      });
    }

    if (!tableInfo.responsible_relation) {
      await queryInterface.addColumn('users', 'responsible_relation', {
        type: Sequelize.STRING(50),
        allowNull: true,
      });
    }

    if (!tableInfo.is_minor) {
      await queryInterface.addColumn('users', 'is_minor', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      });
    }

    if (!tableInfo.lgpd_date) {
      await queryInterface.addColumn('users', 'lgpd_date', {
        type: Sequelize.DATE,
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'lgpd_date');
    await queryInterface.removeColumn('users', 'is_minor');
    await queryInterface.removeColumn('users', 'responsible_relation');
    await queryInterface.removeColumn('users', 'responsible_id');
  },
};
