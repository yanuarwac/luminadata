const mongoose = require('mongoose');

const importHistorySchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true
  },
  totalRows: {
    type: Number,
    required: true,
    default: 0
  },
  successRows: {
    type: Number,
    required: true,
    default: 0
  },
  failedRows: {
    type: Number,
    required: true,
    default: 0
  },
  status: {
    type: String,
    enum: ['Success', 'Failed', 'Partial Success', 'Processing'],
    default: 'Processing'
  },
  errorLogs: [{
    row: Number,
    message: String
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('ImportHistory', importHistorySchema);
