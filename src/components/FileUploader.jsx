import React, { useRef, useState } from 'react';
import * as XLSX from 'xlsx';

/**
 * FileUploader
 * Props:
 * - onData(rows: Array<object>, columns: string[]): void
 */
export default function FileUploader({ onData }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');

  const handleFile = async (file) => {
    setError('');
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const json = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
      const columns = Array.isArray(json) && json.length > 0 ? Object.keys(json[0]) : [];
      onData(json, columns);
    } catch (e) {
      console.error(e);
      setError('Could not read file. Please upload a valid .xlsx, .xls, or .csv file.');
    }
  };

  const onChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleFile(file);
  };

  return (
    <div className="uploader">
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        onChange={onChange}
      />
      {error && <div className="error">{error}</div>}
      <small>Accepted formats: .xlsx, .xls, .csv. Use the first sheet in the workbook.</small>
    </div>
  );
}
