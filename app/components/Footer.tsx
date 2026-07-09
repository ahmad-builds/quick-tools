'use client';
export default function Footer() {
  return (
    <footer style={{
      width: '100%',
      backgroundColor: '#0A0A0A',
      padding: '64px 6vw 32px',
      borderTop: '1px solid #1A1A1A',
    }}>

      {/* Top Section */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr 1fr',
        gap: '48px',
        marginBottom: '48px',
      }}>

        {/* Brand */}
        <div>
          <p style={{
            fontSize: '22px',
            fontWeight: '800',
            color: '#FFFFFF',
            letterSpacing: '-1px',
            marginBottom: '12px',
          }}>
            Quick<span style={{ color: 'var(--green)' }}>Tools</span>
          </p>
          <p style={{
            fontSize: '14px',
            color: '#666666',
            lineHeight: '1.7',
            maxWidth: '260px',
          }}>
            Fast, free tools for everyone. No signup, no fluff — just exactly what you need.
          </p>
        </div>

        {/* Tools */}
        <div>
          <p style={{
            fontSize: '13px',
            fontWeight: '700',
            color: '#FFFFFF',
            marginBottom: '16px',
            letterSpacing: '0.5px',
          }}>
            TOOLS
          </p>
          {['Image Tools', 'PDF Tools', 'SEO Tools', 'Text Tools', 'Dev Tools'].map((item) => (
            <a key={item} href="#" style={{
              display: 'block',
              fontSize: '14px',
              color: '#666666',
              marginBottom: '10px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseLeave={e => (e.currentTarget.style.color = '#666666')}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Company */}
        <div>
          <p style={{
            fontSize: '13px',
            fontWeight: '700',
            color: '#FFFFFF',
            marginBottom: '16px',
            letterSpacing: '0.5px',
          }}>
            COMPANY
          </p>
          {['About Us', 'Blog', 'Careers', 'Contact', 'Privacy Policy'].map((item) => (
            <a key={item} href="#" style={{
              display: 'block',
              fontSize: '14px',
              color: '#666666',
              marginBottom: '10px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseLeave={e => (e.currentTarget.style.color = '#666666')}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Support */}
        <div>
          <p style={{
            fontSize: '13px',
            fontWeight: '700',
            color: '#FFFFFF',
            marginBottom: '16px',
            letterSpacing: '0.5px',
          }}>
            SUPPORT
          </p>
          {['Help Center', 'FAQ', 'Report Bug', 'Feature Request', 'Status'].map((item) => (
            <a key={item} href="#" style={{
              display: 'block',
              fontSize: '14px',
              color: '#666666',
              marginBottom: '10px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseLeave={e => (e.currentTarget.style.color = '#666666')}
            >
              {item}
            </a>
          ))}
        </div>

      </div>

      {/* Divider */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        borderTop: '1px solid #1A1A1A',
        paddingTop: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>

        {/* Copyright */}
        <p style={{
          fontSize: '13px',
          color: '#444444',
        }}>
          © 2026 QuickTools. All rights reserved.
        </p>

        {/* Social Links */}
        <div style={{ display: 'flex', gap: '16px' }}>
          {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
            <a key={social} href="#" style={{
              fontSize: '13px',
              color: '#444444',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseLeave={e => (e.currentTarget.style.color = '#444444')}
            >
              {social}
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}