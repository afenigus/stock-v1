'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Items', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING
      },
      uom: {
        type: Sequelize.STRING
      },
      model: {
        type: Sequelize.STRING
      },
      make: {
        type: Sequelize.STRING
      },
      quantity: {
        type: Sequelize.INTEGER,
        defaultValue:0
      },
      totalQuantity: {
        type: Sequelize.INTEGER,
        defaultValue:0
      },
      totalPrice: {
        type: Sequelize.DECIMAL,
        defaultValue:0
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
    await queryInterface.addConstraint('Items', {
    fields: ['model', 'name'],
    type: 'unique',
    name: 'unique_model_name_constraint'
  });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Items');
  }
};