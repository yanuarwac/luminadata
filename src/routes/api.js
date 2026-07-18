const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const { uploadFile } = require('../controllers/uploadController');
const { processImport } = require('../controllers/importController');
const { getHistory } = require('../controllers/historyController');

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = './uploads';
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.csv' && ext !== '.xls' && ext !== '.xlsx') {
      return cb(new Error('Only Excel and CSV files are allowed'));
    }
    cb(null, true);
  }
});

// Routes
router.post('/upload', upload.single('file'), uploadFile);
router.post('/import', processImport);
router.get('/history', getHistory);

module.exports = router;
