import Head from 'next/head';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import PirepsTable from '../components/PirepsTable';
import DocumentsTable from '../components/DocumentsTable';

/**
 * ATA21 page
 * Fetches and displays maintenance reports (PIREPS/MAREPS) and FTD/SL documents
 * for ATA chapter 21.  Users must be authenticated; token is pulled from
 * localStorage.  Basic filtering is provided via query params to the API.
 */
export default function ATA21() {
  const [token, setToken] = useState(null);
  const [pireps, setPireps] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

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
        // fetch PIREPS with default pagination limit 50
        const pirepsRes = await axios.get(`${apiBase}/api/ata21/pireps?limit=50`, config);
        const docsRes = await axios.get(`${apiBase}/api/ata21/documents`, config);
        setPireps(pirepsRes.data.data || []);
        setDocuments(docsRes.data || []);
      } catch (err) {
        setError('Failed to fetch ATA21 data');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [apiBase, token]);

  if (!token) {
    // redirect to dashboard login if not logged in; reuse login UI on home page
    return (
      <Layout>
        <Head>
          <title>ATA 21 – Login required</title>
        </Head>
        <p>You must log in to view ATA 21 reports.</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <Head>
        <title>ATA 21 Maintenance Reports and Documents</title>
        <meta name="description" content="ATA 21 PIREPS/MAREPS and documents" />
      </Head>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        <>
          <section>
            <h2>ATA 21 PIREPS/MAREPS</h2>
            <p>Showing {pireps.length} of the most recent maintenance reports.</p>
            <PirepsTable data={pireps} />
          </section>
          <section style={{ marginTop: '2rem' }}>
            <h2>ATA 21 FTD/Service Letters</h2>
            <p>Total documents: {documents.length}</p>
            <DocumentsTable data={documents} />
          </section>
        </>
      )}
    </Layout>
  );
}