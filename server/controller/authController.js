
const { User } = require("../models");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const getToken = (id) => {
    return jwt.sign({ id: id }, process.env.JWT_SECRETE, {
      expiresIn: "30d",
    });
  };
  
  exports.signup = catchAsync(async (req, res) => {
    const user = await User.create(req.body);
  
    const token = getToken(user.id);
    res.json({
      status: "seccess",
      token: token,
      user: user,
    });
  });
  
  exports.login = catchAsync(async (req, res, next) => {
    //  check phone number and password is provides
    const { phone, password } = req.body;
    if (!phone || !password) {
      return next(
        new AppError("phone number and password must be provided!", 401)
      );
    }
  
    // find user
    let user = await User.findOne({
      where: { [Op.or]: [{ phone: phone }, { username: phone }] },
    });
    console.log(user);
    if (!user) {
      return next(new AppError("invalid username or phone", 401));
    }
    // check if the password is correct
    const correctPassword = await bcrypt.compare(password, user.password);
    console.log(2222222222, correctPassword);
    if (!correctPassword) {
      return next(new AppError("invalid  password", 401));
    }
    // generate token
    const token = getToken(user.id);
    // send response
  
    user = await User.findOne({
      where: { [Op.or]: [{ phone: phone }, { username: phone }] },
      attributes: { exclude: ["password", "passwordConfirm"] },
  
      order: [[ProfileImage, "createdAt", "DESC"]],
    });
  
    res.status(200).json({
      status: "succes",
      token: token,
      user: user,
    });
  });

//   User.beforeCreate(async (user) => {
//     console.log("sldksksdksjkdkjsdjnknj");
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(user.password, salt);

//     user.password = hashedPassword;
//     user.passwordConfirm = hashedPassword;
//   });
//   // User.addHook("beforeDestroy", (user, options) => {
//   //   return Post.destroy({ where: { UserId: user.id } });
//   // });

//   return User;