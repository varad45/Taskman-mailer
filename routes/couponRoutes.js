const express = require("express");
const { sendCoupons } = require("../controllers/couponController");

const router = express.Router();

router.post("/send-coupons", sendCoupons);

module.exports = router;
