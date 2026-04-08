const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    validity: Date,
  },
  { collection: "Coupons" },
);

module.exports = mongoose.model("Coupon", couponSchema);
