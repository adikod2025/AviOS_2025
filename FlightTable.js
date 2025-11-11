/**
 * Displays a simple table of flight information.  In a real implementation
 * consider using a data grid component for pagination, sorting, and
 * accessibility features.
 */
export default function FlightTable({ flights }) {
  if (!flights || flights.length === 0) {
    return <p>No flights available.</p>;
  }
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
      <thead>
        <tr style={{ backgroundColor: '#eee' }}>
          <th style={{ border: '1px solid #ddd', padding: '0.5rem' }}>ID</th>
          <th style={{ border: '1px solid #ddd', padding: '0.5rem' }}>Origin</th>
          <th style={{ border: '1px solid #ddd', padding: '0.5rem' }}>Destination</th>
          <th style={{ border: '1px solid #ddd', padding: '0.5rem' }}>Status</th>
          <th style={{ border: '1px solid #ddd', padding: '0.5rem' }}>Aircraft</th>
          <th style={{ border: '1px solid #ddd', padding: '0.5rem' }}>Departure</th>
          <th style={{ border: '1px solid #ddd', padding: '0.5rem' }}>Arrival</th>
        </tr>
      </thead>
      <tbody>
        {flights.map(flight => (
          <tr key={flight.id}>
            <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>{flight.id}</td>
            <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>{flight.origin}</td>
            <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>{flight.destination}</td>
            <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>{flight.status}</td>
            <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>{flight.aircraft}</td>
            <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>{new Date(flight.departureTime).toLocaleString()}</td>
            <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>{new Date(flight.arrivalTime).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}