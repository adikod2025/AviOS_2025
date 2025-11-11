import React from 'react';

/**
 * Table component to display ATA21 PIREPS/MAREPS records.
 * Accepts an array of objects with keys defined in the JSON dataset:
 * { no, wo, aircraft, state, issue_date, due_date, ata, type, parts, ref, mel, dd, description }
 */
export default function PirepsTable({ data }) {
  if (!data || data.length === 0) {
    return <p>No reports found.</p>;
  }
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>W/O</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>A/C</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>State</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Issue Date</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Due Date</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>ATA</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Type</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '0.5rem' }}>{r.wo}</td>
              <td style={{ padding: '0.5rem' }}>{r.aircraft}</td>
              <td style={{ padding: '0.5rem' }}>{r.state}</td>
              <td style={{ padding: '0.5rem' }}>{r.issue_date}</td>
              <td style={{ padding: '0.5rem' }}>{r.due_date}</td>
              <td style={{ padding: '0.5rem' }}>{r.ata}</td>
              <td style={{ padding: '0.5rem' }}>{r.type}</td>
              <td style={{ padding: '0.5rem', maxWidth: '300px' }}>{r.description && r.description.length > 120 ? `${r.description.slice(0, 120)}…` : r.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}