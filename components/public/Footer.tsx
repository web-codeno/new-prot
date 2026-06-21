export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: '#111113',
      borderTop: '1px solid #1E1E22',
      padding: '3rem 0 1.5rem',
      marginTop: '4rem',
    }}>
      <div className="container-max">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Brand */}
          <div>
            <h3 style={{ color: '#00D4AA', marginBottom: '1rem' }}>Nexify</h3>
            <p style={{ color: '#8A8A9A', fontSize: '0.95rem' }}>
              Professional digital design and development services
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: '#F0F0F5', marginBottom: '1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#services" style={{ color: '#8A8A9A', textDecoration: 'none' }}>Services</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#portfolio" style={{ color: '#8A8A9A', textDecoration: 'none' }}>Portfolio</a>
              </li>
              <li>
                <a href="#pricing" style={{ color: '#8A8A9A', textDecoration: 'none' }}>Pricing</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#F0F0F5', marginBottom: '1rem' }}>Contact</h4>
            <p style={{ color: '#8A8A9A', fontSize: '0.95rem' }}>
              <a href="mailto:contact@nexify.com" style={{ color: '#8A8A9A', textDecoration: 'none' }}>
                contact@nexify.com
              </a>
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid #1E1E22', paddingTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: '#8A8A9A', fontSize: '0.9rem' }}>
            © {currentYear} Nexify. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
