import Head from 'next/head';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import FlightTable from '../components/FlightTable';
import MetricsChart from '../components/MetricsChart';
import LoginForm from '../components/LoginForm';

export default function Home() {
  const [flights, setFlights] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);

  // Determine API base URL from environment variable; fallback to local dev port
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

  // On mount, attempt to load token from local storage
  useEffect(() => {
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  useEffect(() => {
    async function fetchData() {
      if (!token) return;
      setLoading(true);
      setError(null);
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const [flightsRes, metricsRes] = await Promise.all([
          axios.get(`${apiBase}/api/flights`, config),
          axios.get(`${apiBase}/api/metrics`, config)
        ]);
        setFlights(flightsRes.data);
        setMetrics(metricsRes.data);
      } catch (err) {
        setError('Failed to fetch data from API');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [apiBase, token]);

  const handleLogin = (newToken) => {
    setToken(newToken);
  };

  // If not logged in, show login form
  if (!token) {
    return (
      <Layout>
        <Head>
          <title>AvioS Intelligence – Login</title>
        </Head>
        <LoginForm apiBase={apiBase} onLogin={handleLogin} />
      </Layout>
    );
  }

  return (
    <Layout>
      <Head>
        <title>AvioS Intelligence Dashboard</title>
        <meta name="description" content="Production‑grade AvioS operations dashboard" />
      </Head>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        <>
          <section>
            <h2>Operational Metrics</h2>
            {metrics && (
              <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ marginRight: '2rem' }}>
                  <p>Total Flights: <strong>{metrics.totalFlights}</strong></p>
                  <p>On‑Time Percentage: <strong>{metrics.onTimePercentage}%</strong></p>
                  <p>Delayed Percentage: <strong>{metrics.delayedPercentage}%</strong></p>
                </div>
                <MetricsChart metrics={metrics} />
              </div>
            )}
          </section>
          <section style={{ marginTop: '2rem' }}>
            <h2>Flights</h2>
            <FlightTable flights={flights} />
          </section>
        </>
      )}
    </Layout>
  );
}
