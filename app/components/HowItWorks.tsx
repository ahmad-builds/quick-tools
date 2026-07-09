const steps = [
  {
    title: 'Search Your Tool',
    desc: 'Browse through 100+ tools or simply search for what you need. Find the right tool in seconds.',
    iconBg: '#818CF8',
    shadowColor: 'rgba(129,140,248,0.3)',
    icon: (
      <svg width="36" height="36" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    title: 'Use Instantly',
    desc: 'No signup required. Just open the tool and start using it right away. Fast and free forever.',
    iconBg: '#2DD4BF',
    shadowColor: 'rgba(45,212,191,0.3)',
    icon: (
      <svg width="36" height="36" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
        <path d="M8 12h8M12 8l4 4-4 4"/>
      </svg>
    ),
  },
  {
    title: 'Get Results',
    desc: 'Download or copy your results instantly. All processing happens in your browser - 100% private.',
    iconBg: '#C084FC',
    shadowColor: 'rgba(192,132,252,0.3)',
    icon: (
      <svg width="36" height="36" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section style={{
      width: '100%',
      backgroundColor: '#FFFFFF',
      padding: '80px 6vw',
      borderTop: '1px solid #F0F0F0',
    }}>

      {/* Heading */}
      <h2 style={{
        textAlign: 'center',
        fontSize: 'clamp(28px, 4vw, 48px)',
        fontWeight: '800',
        color: '#000000',
        letterSpacing: '-1px',
        marginBottom: '64px',
      }}>
        How it works?
      </h2>

      {/* Steps */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
      }}>
        {steps.map((step, index) => (
          <div key={step.title} style={{
            display: 'flex',
            alignItems: 'flex-start',
            flex: 1,
          }}>

            {/* Step Content */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              flex: 1,
              padding: '0 16px',
            }}>

              {/* Icon Box */}
              <div style={{
                width: '88px',
                height: '88px',
                borderRadius: '24px',
                backgroundColor: step.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                boxShadow: `0 12px 32px ${step.shadowColor}`,
              }}>
                {step.icon}
              </div>

              {/* Title */}
              <p style={{
                fontSize: '17px',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '10px',
              }}>
                {step.title}
              </p>

              {/* Description */}
              <p style={{
                fontSize: '14px',
                color: '#888888',
                lineHeight: '1.6',
                maxWidth: '220px',
              }}>
                {step.desc}
              </p>
            </div>

            {/* Dotted Line */}
            {index < steps.length - 1 && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                paddingTop: '40px',
                flexShrink: 0,
              }}>
                <div style={{
                  width: '100px',
                  position: 'relative',
                  borderTop: '2px dashed #D0D0D0',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-5px',
                    left: '25%',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: step.iconBg,
                  }}/>
                  <div style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '25%',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: steps[index + 1].iconBg,
                  }}/>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}