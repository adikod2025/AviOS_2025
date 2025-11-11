import React from 'react';

/**
 * Table component to display ATA21 FTD/Service Letter documents.
 * Each entry includes article number, title, dates and optional SDR information.
 */
export default function DocumentsTable({ data }) {
  if (!data || data.length === 0) {
    return <p>No documents found.</p>;
  }
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Article No.</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Title</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Originated</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>Published</th>
            <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left', padding: '0.5rem' }}>SDR Info</th>
          </tr>
        </thead>
        <tbody>
          {data.map((doc, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '0.5rem' }}>{doc.article_num}</td>
              <td style={{ padding: '0.5rem' }}>{doc.title}</td>
              <td style={{ padding: '0.5rem' }}>{doc.date_originated}</td>
              <td style={{ padding: '0.5rem' }}>{doc.published_date}</td>
              <td style={{ padding: '0.5rem' }}>{doc.sdr_information || ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}