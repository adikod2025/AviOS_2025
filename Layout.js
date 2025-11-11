import Link from 'next/link';

/**
 * Simple layout component that wraps pages in a consistent header and footer.
 * A real system would extract the navigation into its own module and
 * dynamically render menu items based on user role.  Here we hard‑code
 * a basic navigation bar for demonstration purposes.
 */
export default function Layout({ children }) {
  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: '#0A3D62', color: 'white', padding: '1rem' }}>
        <h1>AvioS Intelligence</h1>
        <nav style={{ marginTop: '0.5rem' }}>
          <Link href="/">
            <a style={{ marginRight: '1rem', color: 'white', textDecoration: 'none' }}>Dashboard</a>
          </Link>
          <Link href="/ata21">
            <a style={{ marginRight: '1rem', color: 'white', textDecoration: 'none' }}>ATA 21</a>
          </Link>
        </nav>
      </header>
      <main style={{ flex: 1, padding: '1rem' }}>{children}</main>
      <footer style={{ background: '#F0F0F0', textAlign: 'center', padding: '0.5rem', fontSize: '0.9rem' }}>
        <span>© {new Date().getFullYear()} AvioS Intelligence. All rights reserved.</span>
      </footer>
    </div>
  );
}