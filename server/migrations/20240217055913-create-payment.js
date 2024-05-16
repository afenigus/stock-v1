"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Payments", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      referenceNumber: {
        type: Sequelize.STRING,
      },
      fsNumber: {
        type: Sequelize.STRING,
      },
      paymentAmount: {
        type: Sequelize.DECIMAL,
      },
      remainingPayment: {
        type: Sequelize.DECIMAL,
        defaultValue: 0,
      },
      date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      CreditId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Credits",
          key: "id",
        },
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Payments");
  },
};
