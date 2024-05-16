'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.sequelize.query(
      'ALTER TABLE "Cash" ADD CONSTRAINT unique2_reference_item UNIQUE ("referenceNumber", "ItemId")'
    );
    await queryInterface.sequelize.query(
      'ALTER TABLE "Purchases" ADD CONSTRAINT unique3_reference_item UNIQUE ("referenceNumber", "ItemId")'
    );
    await queryInterface.sequelize.query(
      'ALTER TABLE "Credits" ADD CONSTRAINT unique_reference_item UNIQUE ("referenceNumber", "ItemId")'
    );
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
