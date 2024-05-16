'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.Credit, { foreignKey: "CreditId" });
    }
  }
  Payment.init(
  {
    referenceNumber: {
      type: DataTypes.STRING,
    },
    fsNumber: {
      type: DataTypes.STRING,
    },
    paymentAmount: {
      type: DataTypes.DECIMAL,
    },
    remainingPayment: {
      type: DataTypes.DECIMAL,
      defaultValue:0
    },
    date: {
        type: DataTypes.DATE,
    },
  }, {
    sequelize,
    modelName: 'Payment',
  });
  return Payment;
};