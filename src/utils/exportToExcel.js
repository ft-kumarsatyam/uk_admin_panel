// utils/exportToExcel.js
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

// export const exportToExcel = (data, headers = null, fileName = 'data.xlsx') => {
//   if (!data || data.length === 0) return;

//   const worksheetData = headers
//     ? [headers.map(h => h.label), ...data.data.map(row => headers.map(h => row[h.key] ?? ''))]
//     : data;

//   const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
//   const workbook = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

//   const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
//   const fileData = new Blob([excelBuffer], { type: 'application/octet-stream' });

//   saveAs(fileData, fileName);
// };
const getNestedValue = (obj, path) => {
  return path.split('.').reduce((acc, part) => acc && acc[part] !== undefined ? acc[part] : '', obj);
};

export const exportToExcel = (data, headers = null, fileName = 'data.xlsx') => {
  if (!data || data.length === 0) return;

  const worksheetData = headers
    ? [
        headers.map(h => h.label),
        ...data.data.map(row => headers.map(h => getNestedValue(row, h.key)))
      ]
    : data;

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const fileData = new Blob([excelBuffer], { type: 'application/octet-stream' });

  saveAs(fileData, fileName);
};


