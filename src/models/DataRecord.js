const mongoose = require('mongoose');

const dataRecordSchema = new mongoose.Schema({
  // Since columns are dynamic based on mapping, we use mongoose.Schema.Types.Mixed
  // to allow flexible schemas.
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  importId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ImportHistory',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('DataRecord', dataRecordSchema);
