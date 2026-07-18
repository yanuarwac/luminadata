const ImportHistory = require('../models/ImportHistory');
const DataRecord = require('../models/DataRecord');
const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const processImport = async (req, res) => {
  try {
    const { fileId, fileName, mapping } = req.body;

    if (!fileId || !mapping) {
      return res.status(400).json({ message: 'File ID and mapping data are required' });
    }

    const filePath = path.join(__dirname, '../../uploads', fileId);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found on server' });
    }

    // Create an initial history record
    const historyRecord = await ImportHistory.create({
      fileName: fileName || 'Unknown File',
      status: 'Processing'
    });

    // Read the file again
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    // Read all data as objects using headers from first row
    const rawData = xlsx.utils.sheet_to_json(worksheet);

    let successCount = 0;
    let failedCount = 0;
    let errorLogs = [];

    // Simple validation function based on mapping
    // mapping is expected to be { databaseColumn: excelColumn }
    
    const validDataToInsert = [];

    rawData.forEach((row, index) => {
      const rowNumber = index + 2; // +1 for 0-index, +1 for header
      let rowValid = true;
      let rowErrors = [];
      let transformedRow = {};

      // Map the columns
      for (const [dbCol, excelCol] of Object.entries(mapping)) {
        if (!excelCol) continue; // Skip if mapped to 'abaikan'
        
        const value = row[excelCol];
        
        // Basic required validation (for example purposes)
        // Let's assume 'name' or 'email' are required if mapped
        if ((dbCol === 'name' || dbCol === 'email') && (!value || String(value).trim() === '')) {
          rowValid = false;
          rowErrors.push(`${dbCol} is required`);
        }

        // Basic type validation (e.g. phone must contain numbers)
        if (dbCol === 'phone' && value && !/^[0-9+\-\s()]+$/.test(String(value))) {
          rowValid = false;
          rowErrors.push(`${dbCol} must be a valid phone number`);
        }

        // If email, validate format
        if (dbCol === 'email' && value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(String(value))) {
            rowValid = false;
            rowErrors.push(`Invalid email format`);
          }
        }

        transformedRow[dbCol] = value;
      }

      if (rowValid) {
        successCount++;
        validDataToInsert.push({
          data: transformedRow,
          importId: historyRecord._id
        });
      } else {
        failedCount++;
        errorLogs.push({
          row: rowNumber,
          message: rowErrors.join(', ')
        });
      }
    });

    // Insert valid rows to DataRecord
    if (validDataToInsert.length > 0) {
      await DataRecord.insertMany(validDataToInsert);
    }

    // Determine final status
    let finalStatus = 'Success';
    if (failedCount > 0 && successCount > 0) finalStatus = 'Partial Success';
    if (successCount === 0 && failedCount > 0) finalStatus = 'Failed';

    // Update history record
    historyRecord.totalRows = successCount + failedCount;
    historyRecord.successRows = successCount;
    historyRecord.failedRows = failedCount;
    historyRecord.status = finalStatus;
    historyRecord.errorLogs = errorLogs;
    await historyRecord.save();

    // Delete the temporary file
    fs.unlinkSync(filePath);

    res.status(200).json({
      message: 'Import completed',
      historyId: historyRecord._id,
      status: finalStatus,
      totalRows: historyRecord.totalRows,
      successRows,
      failedRows,
      errors: errorLogs.slice(0, 50) // Return only first 50 errors in response
    });
  } catch (error) {
    console.error('Error processing import:', error);
    res.status(500).json({ message: 'Server error processing import', error: error.message });
  }
};

module.exports = {
  processImport
};
