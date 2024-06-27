const { Cash, Item, Customer, sequelize } = require("../models");
const catchAsync = require("../utils/catchAsync");
const { Op, QueryTypes} = require("sequelize");

exports.getsales = catchAsync(async (req, res) => {
  const { from, to } = req.query;
  const fromDate = new Date(from);
  const toDate = new Date(to);
  if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
    return res.status(400).send("Invalid date format");
  }
  const query = `
  SELECT "referenceNumber","fsNumber",date,"fullName",concat(nam,'-',mod)as names,quantity,"unitPrice",SUM((quantity*"unitPrice")/1.15),sum(payment) as sum2
FROM (
  SELECT date, "referenceNumber","fsNumber",c."fullName",i."name" as nam,i."model" as mod,"Cash".quantity,"unitPrice",(select 0) as payment
  FROM "Cash"
  join "Customers" as c on c.id = "Cash"."CustomerId"
  join "Items" as i on i.id = "Cash"."ItemId"

  UNION ALL
  SELECT date, "referenceNumber","fsNumber",c."fullName",i."name" as nam,i."model" as mod,"Credits".quantity,"unitPrice",(("Credits".quantity*"unitPrice")-credit2pay) as payment
  FROM "Credits"
  join "Customers" as c on c.id = "Credits"."CustomerId"
  join "Items" as i on i.id = "Credits"."ItemId"

) AS combined
WHERE date BETWEEN :from and  :to
GROUP by "referenceNumber","fsNumber",date ,"fullName",quantity,"unitPrice",names
order by "referenceNumber";

  `;

  const query2 = `
 SELECT sum("paymentAmount") from "Payments"
 WHERE ("fsNumber" != '' or  "fsNumber" != null) and date BETWEEN :from and  :to;
 
  `;
  const query3 = `
 SELECT sum("paymentAmount") from "Payments"
 WHERE ("fsNumber" = '' or  "fsNumber" is null) and date BETWEEN :from and  :to;
 
  `;
  const query4 = `
SELECT sum(("unitPrice"*"quantity")/1.15)from "Cash"
WHERE date BETWEEN :from and  :to;

  `
  const query5 = `
SELECT sum(("unitPrice"*"quantity")/1.15) from "Cash"
WHERE ("fsNumber" = '' or  "fsNumber" is null) and date BETWEEN :from and  :to;

  `;
  const query6 = `
SELECT sum(("unitPrice"*"quantity")/1.15) from "Credits"
WHERE ("fsNumber" = '' or  "fsNumber" is null) and date BETWEEN :from and  :to;

  `;
//   const query7 = `
// SELECT "paymentAmount" from "Payments"
// WHERE date BETWEEN :from and  :to;

//   `;
  const results = await sequelize.query(query, {
    replacements: { from: fromDate, to: toDate },
    type: QueryTypes.SELECT,
  });

  const results2 = await sequelize.query(query2, {
    replacements: { from: fromDate, to: toDate },
    type: QueryTypes.SELECT,
  });
  const result3 = await sequelize.query(query3, {
    replacements: { from: fromDate, to: toDate },
    type: QueryTypes.SELECT,
  });
  const result4 = await sequelize.query(query4, {
    replacements: { from: fromDate, to: toDate },
    type: QueryTypes.SELECT,
  });
  const result5 = await sequelize.query(query5, {
    replacements: { from: fromDate, to: toDate },
    type: QueryTypes.SELECT,
  });
  const result6 = await sequelize.query(query6, {
    replacements: { from: fromDate, to: toDate },
    type: QueryTypes.SELECT,
  });
  // const result7 = await sequelize.query(query7, {
  //   replacements: { from: fromDate, to: toDate },
  //   type: QueryTypes.SELECT,
  // });
  console.log("|||||||", results);
  res.status(201).json({
    status: "success",
    data: results,
    data2: results2,
    data3: result3,
    data4: result4,
    data5: result5,
    data6: result6,
    // data7: result7,
  });
});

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
    order: [["referenceNumber", "DESC"]],

    // limit: limit2,
    // offset: offset,
  });
  if (report) {
    cashs = await Cash.findAll({
      include: [{ model: Item }, { model: Customer }],
      order: [["referenceNumber", "DESC"]],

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
      }
    })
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
