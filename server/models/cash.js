"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Cash extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.Item, { foreignKey: "ItemId" });
      this.belongsTo(models.Customer, { foreignKey: "CustomerId" });
    }
  }
  Cash.init(
    {
      sellerName:{
        type:DataTypes.STRING
      },
      quantity: {
        type: DataTypes.INTEGER,
      },
      unitPrice: {
        type: DataTypes.DECIMAL,
      },
      fsNumber: {
        type: DataTypes.STRING,
    },
      referenceNumber: {
        type: DataTypes.STRING,
      },
      date: {
        type: DataTypes.DATE,
      },
    },
    {
      sequelize,
      modelName: "Cash",
    }
  );
  return Cash;
};
