const { Login } = require("../models");
const { Op } = require("sequelize");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const getToken = (id) => {
  return jwt.sign({ id: id }, "process.env.JWT_SECRETE", {
    expiresIn: "30d",
  });
};

exports.signup = catchAsync(async (req, res) => {
  const user = await Login.create(req.body);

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
  let user = await Login.findOne({
    where: { [Op.or]: [{ phoneNumber: phone }, { userName: phone }] },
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

  user = await Login.findOne({
    where: { [Op.or]: [{ phoneNumber: phone }, { userName: phone }] },
    attributes: { exclude: ["password"] },

    // order: [[ProfileImage, "createdAt", "DESC"]],
  });

  res.status(200).json({
    status: "succes",
    token: token,
    user: user,
  });
});


exports.searchUsers = catchAsync(async (req, res) => {
  const { limit, page, searchText } = req.query;
  const limit2 = limit || 10;
  const page2 = page || 1;
  const offset = (page2 - 1) * limit2 || 0;
  let count;
  let whereCondition = {}; // Define an empty object for the WHERE clause

  if (searchText) {
    whereCondition = {
      name: {
        [Sequelize.Op.iLike]: `%${searchText}%`, // Case-insensitive search
      },
    };
  }

  const users = await Login.findAll({
    where: whereCondition, // Apply the WHERE clause based on the search condition
    order: [["createdAt", "DESC"]],
    // limit: limit2,
    // offset: offset,
  });

  count = await Login.count({ where: whereCondition }); // Count based on the search condition

  res.status(200).json({
    status: "success",
    data: users,
    length: count,
  });
});


exports.updateUser = catchAsync(async (req, res) => {
  const { id } = req.params;
  const user = await Login.findByPk(id);
  await user.update(req.body);

  res.status(201).json({
    status: "success",
    data: user,
  });
});

exports.deleteUser = catchAsync(async (req, res, next) => {
  const id = req.params.id;
  const user = await Login.findByPk(id);

  await user.destroy();
  res.status(200).json({
    status: "seccess",
    data: user,
  });
});

exports.getUsers = catchAsync(async (req, res) => {
  console.log(
    "==============================================================88888888888888888888888888888888"
  );
  const { limit, page, searchText } = req.query;
  const limit2 = limit || 10;
  const page2 = page || 1;
  let count;
  const offset = (page2 - 1) * limit || 0;
  let whereCondition = {}; // Define an empty object for the WHERE clause

  if (searchText) {
    count = await Login.count({ where: whereCondition }); // Count based on the search condition

    whereCondition = {
      name: {
        [Sequelize.Op.iLike]: `%${searchText}%`, // Case-insensitive search
      },
    };
  } else {
    count = await Login.count();
  }
  const users = await Login.findAll({
    where: whereCondition, // Apply the WHERE clause based on the search condition
    order: [["createdAt", "DESC"]],
    // limit: limit2,
    // offset: offset,
  });

  res.status(200).json({
    status: "success",
    data: users,
    length: count,
  });
});