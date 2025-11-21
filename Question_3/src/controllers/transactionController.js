const { fetchData } = require("../services/dataService");
const { DATA_URL } = require("../utils/constants");

const getAverageGasPrice = async (req, res) => {
  try {
    const transactions = await fetchData(DATA_URL);

    if (transactions.length === 0) {
      return res.json({ averageGasPrice: 0 });
    }

    const totalGasPrice = transactions.reduce(
      (sum, tx) => sum + (tx["Gas Price"] || 0),
      0
    );
    const averageGasPrice = totalGasPrice / transactions.length;

    res.json({ averageGasPrice });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch gas price" });
  }
};

const getTransactionsPerBlock = async (req, res) => {
  try {
    const transactions = await fetchData(DATA_URL);
    const blockCounts = {};

    transactions.forEach((tx) => {
      const blockNum = tx["Block Number"];
      blockCounts[blockNum] = (blockCounts[blockNum] || 0) + 1;
    });

    res.json(blockCounts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
};

const transformData = async (req, res) => {
  try {
    const transactions = await fetchData(DATA_URL);

    // Sort by timestamp descending (assuming recent means latest time)
    transactions.sort((a, b) => {
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    const recentTransactions = transactions.slice(0, 10);

    const transformed = recentTransactions.map((tx) => {
      const newTx = { ...tx };
      delete newTx["Max Priority Fee Per Gas"];
      delete newTx["Status"];
      delete newTx["Max Fee Per Gas"];
      delete newTx["Nonce"];
      delete newTx["Gas Used"];
      return newTx;
    });

    res.json(transformed);
  } catch (error) {
    res.status(500).json({ error: "Failed to transform data" });
  }
};

const getBlockDetails = async (req, res) => {
  try {
    const transactions = await fetchData(DATA_URL);
    const blocks = {};

    transactions.forEach((tx) => {
      const blockNum = tx["Block Number"];
      if (!blocks[blockNum]) {
        blocks[blockNum] = {
          timestamp: tx["Timestamp"], // Assuming all tx in block have same timestamp or taking one
          totalGasPrice: 0,
          count: 0,
        };
      }
      blocks[blockNum].totalGasPrice += tx["Gas Price"] || 0;
      blocks[blockNum].count += 1;
    });

    const blockDetails = Object.keys(blocks).map((blockNum) => {
      const block = blocks[blockNum];
      return {
        blockNumber: blockNum,
        timestamp: block.timestamp,
        averageGasPrice: block.totalGasPrice / block.count,
        transactionCount: block.count,
      };
    });

    res.json(blockDetails);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch block details" });
  }
};

const getBlockByNumber = async (req, res) => {
  try {
    const blockNumber = parseInt(req.params.blockNumber);
    const transactions = await fetchData(DATA_URL);

    const blockTransactions = transactions.filter(
      (tx) => tx["Block Number"] === blockNumber
    );

    if (blockTransactions.length === 0) {
      return res.status(404).json({ error: "Block not found" });
    }

    const timestamp = blockTransactions[0]["Timestamp"];
    const count = blockTransactions.length;

    res.json({
      blockNumber,
      timestamp,
      transactionCount: count,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch block" });
  }
};

module.exports = {
  getAverageGasPrice,
  getTransactionsPerBlock,
  transformData,
  getBlockDetails,
  getBlockByNumber,
};
