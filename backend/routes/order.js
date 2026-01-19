const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/orders", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json({ message: "Order placed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
