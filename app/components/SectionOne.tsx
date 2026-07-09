export default function SectionOne() {
  return (
    <section
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        padding: '0 6vw',
      }}
    >
      {/* Content */}
      <div style={{ maxWidth: '900px' }}>

        {/* Heading */}
        <h1 style={{
          marginBottom: '24px',
          color: '#000000',
          letterSpacing: '-3px',
        }}>
          The precise utility belt
          <br />
        <span style={{ color: 'var(--green)' }}>for everyone.</span>
        </h1>

        {/* Subheading */}
        <p style={{
          maxWidth: '560px',
          marginBottom: '40px',
          fontSize: '18px',
          lineHeight: '1.6',
          color: '#555555',
        }}>
          Fast, free tools designed for everyone. No Signup, no fluff — just exactly what you need to get the job done.
        </p>

        {/* Search Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: '#F5F5F5',
          border: '1px solid #E0E0E0',
          borderRadius: '12px',
          padding: '14px 20px',
          maxWidth: '520px',
          marginBottom: '48px',
        }}>
          <svg width="20" height="20" fill="none" stroke="#999" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search over 100+ tools..."
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#000000',
              fontSize: '16px',
              width: '100%',
            }}
          />
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
        }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="20" height="20" fill="none" stroke="var(--green)" strokeWidth="2" viewBox="0 0 24 24">
              <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5"/>
            </svg>
            <strong style={{ color: '#000000', fontSize: '17px' }}>100+</strong>
            <span style={{ color: '#777777', fontSize: '15px' }}>Tools</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="20" height="20" fill="none" stroke="var(--green)" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            <strong style={{ color: '#000000', fontSize: '17px' }}>10</strong>
            <span style={{ color: '#777777', fontSize: '15px' }}>Categories</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="20" height="20" fill="none" stroke="var(--green)" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            <strong style={{ color: '#000000', fontSize: '17px' }}>Free</strong>
            <span style={{ color: '#777777', fontSize: '15px' }}>Forever</span>
          </div>

        </div>
      </div>
    </section>
  )
}