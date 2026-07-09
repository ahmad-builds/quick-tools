export default function LiveStats() {
  return (
    <section style={{
      width: '100%',
      backgroundColor: '#FFFFFF',
      padding: '60px 6vw',
      borderTop: '1px solid #F0F0F0',
      borderBottom: '1px solid #F0F0F0',
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '32px',
      }}>

        {/* Stat 1 */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: '800',
            color: '#0A0A0A',
            letterSpacing: '-2px',
            marginBottom: '8px',
          }}>
            50K+
          </h2>
          <p style={{
            fontSize: '15px',
            color: '#888888',
            fontWeight: '400',
          }}>
            Active Users
          </p>
        </div>

        {/* Stat 2 */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: '800',
            color: '#0A0A0A',
            letterSpacing: '-2px',
            marginBottom: '8px',
          }}>
            1M+
          </h2>
          <p style={{
            fontSize: '15px',
            color: '#888888',
            fontWeight: '400',
          }}>
            Files Processed
          </p>
        </div>

        {/* Stat 3 */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: '800',
            color: '#0A0A0A',
            letterSpacing: '-2px',
            marginBottom: '8px',
          }}>
            100+
          </h2>
          <p style={{
            fontSize: '15px',
            color: '#888888',
            fontWeight: '400',
          }}>
            Online Tools
          </p>
        </div>

        {/* Stat 4 */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: '800',
            color: '#0A0A0A',
            letterSpacing: '-2px',
            marginBottom: '8px',
          }}>
            99.9%
          </h2>
          <p style={{
            fontSize: '15px',
            color: '#888888',
            fontWeight: '400',
          }}>
            Uptime
          </p>
        </div>

      </div>
    </section>
  )
}