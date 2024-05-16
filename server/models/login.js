"use strict";
const { Model } = require("sequelize");
const bcrypt = require("bcryptjs");

module.exports = (sequelize, DataTypes) => {
  class Login extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Login.init(
    {
      userName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      role: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Login",
    }
  );
  Login.beforeCreate(async (user) => {
    console.log("sldksksdksjkdkjsdjnknj");
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(user.password, salt);

    user.password = hashedPassword;
  });
  // User.addHook("beforeDestroy", (user, options) => {
  //   return Post.destroy({ where: { UserId: user.id } });
  // });

  return Login;
};
