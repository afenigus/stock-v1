'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Item extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Item.init({
    name: DataTypes.STRING,
    model: DataTypes.STRING,
    make:DataTypes.STRING,
    uom:DataTypes.STRING,
    quantity: {
      type: DataTypes.INTEGER,
      defaultValue:0
    },
    
    totalQuantity: {
      type: DataTypes.INTEGER,
      defaultValue:0
    },
    totalPrice: {
      type: DataTypes.DECIMAL,
      defaultValue:0
    },
  }, {
    sequelize,
    modelName: 'Item',
  });
  return Item;
};