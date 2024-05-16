"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Customer extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Customer.init(
    {
      fullName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      sellerName: DataTypes.STRING,
      tinNumber: DataTypes.STRING,
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phoneNumbertwo: DataTypes.STRING, 
      email: DataTypes.STRING,
      remainingAmount: {
      type: DataTypes.DECIMAL,
      defaultValue:0
    },
    },
    {
      sequelize,
      modelName: "Customer",
    }
  );
  return Customer;
};
