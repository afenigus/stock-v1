const { Cash, Item, Customer } = require("../models");
const catchAsync = require("../utils/catchAsync");
const { Op } = require("sequelize");

exports.createCash = catchAsync(async (req, res) => {
  console.log(req.body);
  // req.body.owner = req.user.id;

  const item = await Item.findByPk(req.body.ItemId);

  if (item.quantity < req.body.quantity) {
    return res.status(400).json({
      status: "error",
      error: "invalid quantity",
    });
  }
  item.quantity = Number(item.quantity) - Number(req.body.quantity);

  await item.save();
  const cash = await Cash.create(req.body);

  res.status(201).json({
    status: "success",
    data: cash,
  });
});

exports.getCashs = catchAsync(async (req, res) => {
  console.log(
    "==============================================================88888888888888888888888888888888"
  );
  const { limit, page, report, referenceNumber, fromDate, toDate } = req.query;
  const limit2 = limit || 10;
  const page2 = page || 1;

  const offset = (page2 - 1) * limit || 0;

  let cashs = await Cash.findAll({
    include: [{ model: Item }, { model: Customer }],
    order: [["date", "DESC"]],

    // limit: limit2,
    // offset: offset,
  });
  if (report) {
    cashs = await Cash.findAll({
      include: [{ model: Item }, { model: Customer }],
      order: [["date", "DESC"]],

      where: {
        referenceNumber: referenceNumber,
        // date: {
        //   [Op.between]: [fromDate, toDate],
        // },
      },
    });
  }

  let count = await Cash.count();
  if (report) {
    count = await Cash.count({
      where: {
        referenceNumber: referenceNumber,
        // date: {
        //   [Op.between]: [fromDate, toDate],
        // },
      },
    });
  }
  res.status(200).json({
    status: "success",
    data: cashs,
    length: count,
  });
});

exports.getCash = async (req, res) => {
  const cash = await Cash.findByPk(req.params.id, {
    include: [{ model: Customer }, { model: Item }],
  });
  res.status(200).json({
    status: "success",
    data: cash,
  });
};

exports.updateCash = catchAsync(async (req, res) => {
  const { id } = req.params;
  const cash = await Cash.findByPk(id);
  console.log("cash --- ", req.body);

  const item = await Item.findByPk(cash.ItemId);

  if (Number(item.quantity) + Number(cash.quantity) < req.body.quantity) {
    return res.status(400).json({
      status: "error",
      error: "invalid quantity",
    });
  }
  const t = Number(cash.quantity) - Number(req.body.quantity);

  item.quantity = Number(item.quantity) + t;

  await item.save();
  await cash.update(req.body);
  res.status(201).json({
    status: "success",
    data: cash,
  });
});

exports.deleteCash = catchAsync(async (req, res, next) => {
  const id = req.params.id;
  const cash = await Cash.findByPk(id);
  const item = await Item.findByPk(cash.ItemId);

  item.quantity = Number(item.quantity) + Number(cash.quantity);

  await item.save();
  await cash.destroy();
  res.status(200).json({
    status: "seccess",
    data: cash,
  });
});
