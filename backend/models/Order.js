const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: Array,
  address: String,
  paymentMethod: String,
  bkashNumber: String,
  total: Number,
  status: {
    type: String,
    default: "Pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", orderSchema);
