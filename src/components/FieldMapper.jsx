import React, { useEffect, useMemo } from 'react';

const labelStyle = { display: 'block', marginBottom: 8, fontWeight: 600 };
const rowStyle = { display: 'grid', gridTemplateColumns: '180px 1fr', gap: 12, alignItems: 'center', marginBottom: 12 };

const friendly = {
  age: 'Age Group',
  gender: 'Gender',
  type: 'Type of Violence Experienced',
  custom1: 'Custom Chart 1',
  custom2: 'Custom Chart 2',
  custom3: 'Custom Chart 3',
};

const requiredFields = ['age', 'gender', 'type'];
const optionalFields = ['custom1', 'custom2', 'custom3'];

function guessMapping(columns) {
  const find = (keys) => columns.find((c) => keys.some((k) => c.toLowerCase().includes(k)));
  return {
    age: find(['age', 'age_group', 'age group']),
    gender: find(['gender', 'sex']),
    type: find(['type', 'incident', 'category', 'violence']),
    custom1: '',
    custom2: '',
    custom3: '',
  };
}

export default function FieldMapper({ columns, mapping, setMapping }) {
  const initial = useMemo(() => guessMapping(columns), [columns]);

  useEffect(() => {
    // merge guesses only when keys are not set yet
    const next = { ...mapping };
    let changed = false;
    for (const k of Object.keys(initial)) {
      if (!next[k] && initial[k]) {
        next[k] = initial[k];
        changed = true;
      }
    }
    if (changed) setMapping(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);

  const onSelect = (key, value) => setMapping({ ...mapping, [key]: value || '' });

  return (
    <div className="mapper">
      <h3>Map spreadsheet columns</h3>
      <p className="mapper-subtitle">Required fields are pre-mapped. Add up to 3 custom charts from your data.</p>
      
      <div className="field-section">
        <h4>Required Fields</h4>
        {requiredFields.map((key) => (
          <div key={key} style={rowStyle}>
            <label style={labelStyle}>{friendly[key]}</label>
            <select
              value={mapping[key] || ''}
              onChange={(e) => onSelect(key, e.target.value)}
              className="required-select"
            >
              <option value="">
                {key === 'type' 
                  ? '-- Select the type of violence you have experienced --' 
                  : '-- Select column --'}
              </option>
              {columns.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="field-section">
        <h4>Optional Custom Charts</h4>
        <p className="field-hint">Choose additional columns to visualize (e.g., Location, Time of Day, Reporting Status)</p>
        {optionalFields.map((key) => (
          <div key={key} style={rowStyle}>
            <label style={labelStyle}>{friendly[key]}</label>
            <select
              value={mapping[key] || ''}
              onChange={(e) => onSelect(key, e.target.value)}
            >
              <option value="">-- Not selected --</option>
              {columns.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
