const express = require("express");
const {
  getPayment,
  getPayments,
  updatePayment,
  createPayment,
  deletePayment,
} = require("../controller/PaymentController");

const router = express.Router();

router.route("/").get(getPayments).post(createPayment);
router
  .route("/:id")
  .get(getPayment)
  .patch(updatePayment)
  .delete(deletePayment);

module.exports = router;
