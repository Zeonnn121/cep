import React, { useMemo, useState } from 'react';
import './App.css';
import FileUploader from './components/FileUploader';
import FieldMapper from './components/FieldMapper';
import Dashboard from './components/Dashboard';

function App() {
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [mapping, setMapping] = useState({ age: '', gender: '', type: '', custom1: '', custom2: '', custom3: '' });

  const hasData = rows.length > 0;
  const hasAnyMapping = useMemo(() => Object.values(mapping).some(Boolean), [mapping]);

  return (
    <div className="container">
      <h1>NGP Women Safety Dashboard</h1>
      <p className="subtitle">Upload your Excel (.xlsx/.xls/.csv) data to generate charts by age group, gender, incident type, and reason.</p>

      <section className="section">
        <h2>1) Upload Data</h2>
        <FileUploader
          onData={(data, cols) => {
            setRows(data);
            setColumns(cols);
          }}
        />
        {!hasData && (
          <p className="hint">Tip: Ensure the first row of your sheet contains column headers.</p>
        )}
      </section>

      {hasData && (
        <section className="section">
          <h2>2) Map Columns</h2>
          <FieldMapper columns={columns} mapping={mapping} setMapping={setMapping} />
        </section>
      )}

      {hasData && hasAnyMapping && (
        <section className="section">
          <h2>3) Dashboard</h2>
          <Dashboard rows={rows} mapping={mapping} />
        </section>
      )}
    </div>
  );
}

export default App;
