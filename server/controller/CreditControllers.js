const { Op } = require("sequelize");
const { Credit, Item, Customer,Payment } = require("../models");
const catchAsync = require("../utils/catchAsync");

exports.createCredit = catchAsync(async (req, res) => {
  console.log(req.body);
  console.log(
    "==============================================================88888888888888888888888888888888"
  );
  // req.body.owner = req.user.id;

  const item = await Item.findByPk(req.body.ItemId);
  const customer = await Customer.findByPk(req.body.CustomerId);
  // const payment = await Payment.findByPk(req.body.PaymentId);
  if (item.quantity < req.body.quantity) {
    return res.status(400).json({
      status: "error",
      error: "invalid quantity",
    });
  }
  item.quantity = Number(item.quantity) - Number(req.body.quantity);

  await item.save();
  req.body.credit2pay = Number(req.body.quantity) * Number(req.body.unitPrice);
  // payment.remainingPayment = Number(req.body.quantity) * Number(req.body.unitPrice);
  const credit = await Credit.create(req.body);

  customer.remainingAmount =
    Number(customer.remainingAmount) +
    Number(req.body.quantity) * Number(req.body.unitPrice);
  await customer.save();
  res.status(201).json({
    status: "success",
    data: credit,
  });
});

exports.getCredits = catchAsync(async (req, res) => {
  console.log(
    "==============================================================88888888888888888888888888888888"
  );
  const { limit, page, filter,report,referenceNumber,fromDate,toDate } = req.query;
  const limit2 = limit || 10;
  const page2 = page || 1;

  const offset = (page2 - 1) * limit || 0;

  let credits = await Credit.findAll({
    include: [{ model: Item }, { model: Customer }],
    order: [["referenceNumber", "DESC"]],
    where: {},
    // limit: limit2,
    // offset: offset,
  });

  if (report){
    credits = await Credit.findAll({
      include: [{ model: Item }, { model: Customer }],
      order: [["referenceNumber", "DESC"]],
      where: {
        referenceNumber:referenceNumber,
        // date: {
        //   [Op.between]: [fromDate, toDate]
        // },

      },
    });
  }

  if (filter) {
    credits = await Credit.findAll({
      include: [
        {
          model: Item,
          attributes: ["name","model"],
        },

        {
          model: Customer,
          where: {
            remainingAmount: {
              [Op.gt]: 0,
            },
          },
        },
      ],
      // attributes: ["date", "id",""],
      order: [["date", "DESC"]],
      // group: ["Customer.id", "Credit.id", "Item.id", "date"],
      // limit: limit2,
      // offset: offset,
      distinct: true,
    });
  }

  let count = await Credit.count();
  if(report){
    count = await Credit.count({
      where: {
        referenceNumber:referenceNumber,
        // date: {
        //   [Op.between]: [fromDate, toDate]
        // },
    
      },
    })
      }
  res.status(200).json({
    status: "success",
    data: credits,
    length: count,
  });
});

exports.getCredit = async (req, res) => {
  const credit = await Credit.findByPk(req.params.id, {
    include: [{ model: Customer }, { model: Item }],
  });
  res.status(200).json({
    status: "success",
    data: credit,
  });
};

exports.updateCredit = catchAsync(async (req, res) => {
  const { id } = req.params;
  console.log(req.body);
  const credit = await Credit.findByPk(id);

  console.log("date === ", credit.createdAt, req.body.createdAt);

  credit.createdAt = req.body.createdAt;
  await credit.save();

  const item = await Item.findByPk(credit.ItemId);
  const customer = await Customer.findByPk(credit.CustomerId);
  const payment = await Payment.findAll({CreditId:credit.id});



  if (Number(item.quantity) + Number(credit.quantity) < req.body.quantity) {
    return res.status(400).json({
      status: "error",
      error: "invalid quantity",
    });
  }
  const t = Number(credit.quantity) - Number(req.body.quantity);

  item.quantity = Number(item.quantity) + t;
       
  await item.save();


  const r =
    Number(credit.quantity) * Number(credit.unitPrice) -
    Number(req.body.quantity) * Number(req.body.unitPrice);

    

  console.log(
    credit.quantity,
    credit.unitPrice,
    req.body.quantity,
    req.body.unitPrice,
    r
  );
  customer.remainingAmount = Number(customer.remainingAmount) - r;
  await customer.save();

  for(pay of payment){
    pay.remainingPayment = Number(pay.remainingPayment )-r;
    pay.save();
  }

  req.body.credit2pay = Number(credit.credit2pay) - r;





  await credit.update(req.body);
  res.status(201).json({
    status: "success",
    data: credit,
  });
});

exports.deleteCredit = catchAsync(async (req, res, next) => {
  const id = req.params.id;
  const credit = await Credit.findByPk(id);

  const item = await Item.findByPk(credit.ItemId);
  const customer = await Customer.findByPk(credit.CustomerId);

  const value = credit.quantity * credit.unitPrice;

  //  if(value>customer.remainingAmount){
  //   return res.status(400).json({
  //     status: "error",
  //     error: "invalid quantity",
  //   });

  //  }

  customer.remainingAmount = customer.remainingAmount - value;

  await customer.save();

  item.quantity = Number(item.quantity) + Number(credit.quantity);

  await item.save();

  await credit.destroy();
  res.status(200).json({
    status: "seccess",
    data: credit,
  });
});
