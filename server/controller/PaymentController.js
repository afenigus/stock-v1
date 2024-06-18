const { Payment, Credit, Customer, Item, sequelize } = require("../models");
const catchAsync = require("../utils/catchAsync");
const { Sequelize, where } = require("sequelize");

exports.createPayment = catchAsync(async (req, res) => {
  // req.body.owner = req.user.id;
  const credit = await Credit.findByPk(req.body.CreditId);

  const customer = await Customer.findByPk(credit.CustomerId);

  console.log(customer.remainingAmount, req.body.paymentAmount);

  // if (Number(customer.remainingAmount) < Number(req.body.paymentAmount)) {
  //   return res.status(400).json({
  //     status: "error",
  //     error: "invalid remaining Amount",
  //   });
  // }

  if (Number(credit.credit2pay) < Number(req.body.paymentAmount)) {
    return res.status(400).json({
      status: "error",
      error: "invalid remaining Amount",
    });
  }


  credit.credit2pay =
    Number(credit.credit2pay) - Number(req.body.paymentAmount);
  console.log("======================", credit.credit2pay);
  await credit.save();

  customer.remainingAmount =
    Number(customer.remainingAmount) - Number(req.body.paymentAmount);
  console.log("|||||||||||||", customer.remainingAmount);
  await customer.save();
  req.body.remainingPayment = Number(credit.credit2pay);
  let payment = await Payment.create(req.body);
  payment = { ...payment, referenceNumber: credit.referenceNumber };
  res.status(201).json({
    status: "success",
    data: payment,
  });
});

exports.getPaymentSum = async (req, res) => {
  const {from,to} = req.query
  console.log("|||||||")

  const fromDate = new Date(from);
  const toDate = new Date(to);

  if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
    return res.status(400).send('Invalid date format');
  }

  console.log("|||||||||||||||||||||||||||||||||||||||||||||||||||||",fromDate,toDate)
// const query = `
     
//        SELECT concat(cr."referenceNumber",' - ' ,c."fullName") as credit_reference,"Payments"."referenceNumber","Payments"."fsNumber", "Payments".date,
//        SUM("paymentAmount") as sump,min("remainingPayment") as sumr
//       FROM "Payments"
//       join "Credits" as cr on cr.id = "Payments"."CreditId"
//       JOIN "Customers" as c ON c.id = cr."CustomerId"
//       WHERE "Payments".date BETWEEN :from AND :to
//       GROUP BY "Payments"."referenceNumber","Payments"."fsNumber", "Payments".date, c.id,cr."referenceNumber";
//     `;
const query = `
      SELECT cr."referenceNumber" as credit_reference,"Payments"."referenceNumber","Payments"."fsNumber", "Payments".date,
      c."fullName", SUM("paymentAmount") as sump,min("remainingPayment") as sumr
      FROM "Payments"
      join "Credits" as cr on cr.id = "Payments"."CreditId"
      JOIN "Customers" as c ON c.id = cr."CustomerId"
      WHERE "Payments".date BETWEEN :from AND :to
      GROUP BY cr."referenceNumber","Payments"."referenceNumber","Payments"."fsNumber", "Payments".date, c.id
      ORDER BY cr."referenceNumber" DESC;
      
    `;

    const results = await sequelize.query(query, {
      replacements: { from: fromDate, to: toDate },
      type: Sequelize.QueryTypes.SELECT,
    });


// const results = await sequelize.query(query, { type: QueryTypes.SELECT });
console.log("|||||||",results)

  res.status(200).json({
    status: "success",
    data: results,
  });

 
;
};

exports.getPayments = catchAsync(async (req, res) => {
  try {
    console.log(req.query, "quer");
    let payments;
    const {
      limit = 10,
      page = 1,
      searchText,
      itemName,
      report,
      referenceNumber,
      fromDate,
      toDate,
    } = req.query;
    const offset = (page - 1) * limit;

    let whereCondition = {};
    if (searchText) {
      whereCondition.name = { [Sequelize.Op.iLike]: `%${searchText}%` };
    }
    if (report) {
      console.log("The report flag is set.");
      payments = await Payment.findAll({
        include: [
          {
            model: Credit,
            where: { referenceNumber: referenceNumber }, // Filter credits by referenceNumber
            include: {
              model: Item,

              where: {
                name: itemName, // Filter payments by associated Credit's referenceNumber
              },
            },
          },
        ],
        where: {
          date: {
            [Sequelize.Op.between]: [fromDate, toDate], // Filter payments by date
          },
          "$Credit.referenceNumber$": referenceNumber, // Filter payments by associated Credit's referenceNumber
        },
        order: [["referenceNumber", "DESC"]],
      });
    } else {
      // Find all payments
      payments = await Payment.findAll({
        include: [
          {
            model: Credit,

            include: { model: Item },
          },
        ],
        order: [["referenceNumber", "DESC"]],
        where: whereCondition,
        limit: +limit,
        offset: +offset,
      });
    }

    // Get unique credit IDs
    const uniqueCreditIds = [
      ...new Set(payments.map((payment) => payment.CreditId)),
    ];
    console.log(uniqueCreditIds);
    // // Filter payments based on credit2pay field
    const validPayments = [];
    if (!report) {
      for (const creditId of uniqueCreditIds) {
        const credit = await Credit.findByPk(creditId);
        if (!credit || parseFloat(credit.credit2pay) !== 0) {
          console.log("inside not equal to credit");

          const creditPayments = payments.filter(
            (payment) => payment.CreditId === creditId
          );
          validPayments.push(...creditPayments);
        }
      }
    } else {
      console.log("report flag true");
      for (const creditId of uniqueCreditIds) {
        const credit = await Credit.findByPk(creditId);
        if (credit) {
          console.log("inside not equal to credit");
          const creditPayments = payments.filter(
            (payment) => payment.CreditId === creditId
          );
          validPayments.push(...creditPayments);
        }
      }
    }

    console.log(validPayments);
    res.status(200).json({
      status: "success",
      data: validPayments,
      length: validPayments.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Internal server error" });
  }
});


exports.getPayment = async (req, res) => {
  const payment = await Payment.findByPk(req.params.id, {
    include: { model: Credit },
  });
  res.status(200).json({
    status: "success",
    data: payment,
  });
};

exports.updatePayment = catchAsync(async (req, res) => {
  const { id } = req.params;
  // console.log("||||||||||||||||||||||||||||||||||", req.body);

  const payment = await Payment.findByPk(id);

  const credit = await Credit.findByPk(req.body.CreditId);
  // console.log("||||||||||||||||||||||||||||||||||", credit);

  const customer = await Customer.findByPk(credit.CustomerId);

  console.log(
    "||||||||||||||||||||||||||||||||||",
    credit.credit2pay,
    req.body.paymentAmount,
    Number(credit.credit2pay) + Number(payment.paymentAmount)
  );

  if (
    Number(credit.credit2pay) + Number(payment.paymentAmount) <
    req.body.paymentAmount
  ) {
    return res.status(400).json({
      status: "error",
      error: "invalid remaining Amount",
    });
  }
  const t = Number(payment.paymentAmount) - Number(req.body.paymentAmount);
  customer.remainingAmount = Number(customer.remainingAmount) + t;
  await customer.save();

  credit.credit2pay = Number(credit.credit2pay) + t;
  await credit.save();

  await payment.update(req.body);
  res.status(201).json({
    status: "success",
    data: payment,
  });
});

exports.deletePayment = catchAsync(async (req, res, next) => {
  const id = req.params.id;
  const payment = await Payment.findByPk(id);

  const credit = await Credit.findByPk(payment.CreditId);
  credit.credit2pay = Number(credit.credit2pay) + Number(payment.paymentAmount); //
  await credit.save();

  const customer = await Customer.findByPk(credit.CustomerId);
  customer.remainingAmount =
    Number(customer.remainingAmount) + Number(payment.paymentAmount);
  await customer.save();

  await payment.destroy();
  res.status(200).json({
    status: "seccess",
    data: payment,
  });
});
