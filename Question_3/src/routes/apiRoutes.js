const express = require("express");
const router = express.Router();
const { getTables } = require("../controllers/schemaController");
const {
  getAverageGasPrice,
  getTransactionsPerBlock,
  transformData,
  getBlockDetails,
  getBlockByNumber,
} = require("../controllers/transactionController");

// Schema routes
router.get("/tables", getTables);

// Transaction routes
router.get("/average-gas-price", getAverageGasPrice);
router.get("/transactions-per-block", getTransactionsPerBlock);
router.put("/transform", transformData);
router.get("/block-details", getBlockDetails);
router.get("/block/:blockNumber", getBlockByNumber);

module.exports = router;
