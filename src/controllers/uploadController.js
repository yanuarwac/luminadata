const xlsx = require('xlsx');

const uploadFile = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    // Read the uploaded file to get the columns and a few preview rows
    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Convert sheet to JSON, header: 1 returns array of arrays
    const rawData = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

    if (rawData.length === 0) {
      return res.status(400).json({ message: 'The uploaded file is empty' });
    }

    // Extract headers (first row) and preview data (next 5 rows)
    const headers = rawData[0];
    
    // Sometimes there are empty headers, filter or map them to be safe
    const validHeaders = headers.map((h, i) => h ? String(h).trim() : `Column_${i + 1}`);
    
    // Get up to 5 rows for preview, map array of values to objects using headers
    const previewData = rawData.slice(1, 6).map(row => {
      let rowObj = {};
      validHeaders.forEach((header, index) => {
        rowObj[header] = row[index] !== undefined ? row[index] : null;
      });
      return rowObj;
    });

    res.status(200).json({
      message: 'File uploaded successfully',
      fileId: req.file.filename,
      fileName: req.file.originalname,
      columns: validHeaders,
      previewData: previewData
    });
  } catch (error) {
    console.error('Error processing upload:', error);
    res.status(500).json({ message: 'Server error processing file', error: error.message });
  }
};

module.exports = {
  uploadFile
};
