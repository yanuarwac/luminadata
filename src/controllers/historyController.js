const ImportHistory = require('../models/ImportHistory');

const getHistory = async (req, res) => {
  try {
    const history = await ImportHistory.find().sort({ createdAt: -1 });
    res.status(200).json(history);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ message: 'Server error fetching history', error: error.message });
  }
};

module.exports = {
  getHistory
};
