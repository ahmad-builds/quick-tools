'use client'
const categories = [
  {
    icon: '⌨️',
    name: 'Developer Tools',
    count: 109,
    desc: 'Format, validate, convert, and analyze code and data formats. From JSON formatting to...',
    tools: ['JSON Formatter & Validator', 'Base64 Encoder/Decoder', 'AI Prompt Generator'],
    color: '#EFF6FF',
    iconColor: '#3C82F6',
  },
  {
    icon: '🧮',
    name: 'Math & Calculators',
    count: 48,
    desc: 'From scientific calculations to loan amortization, BMI to compound interest —...',
    tools: ['Loan & Mortgage Calculator', 'BMI Calculator', 'Currency Converter'],
    color: '#FFF7ED',
    iconColor: '#F97316',
  },
  {
    icon: '🖼️',
    name: 'Image Tools',
    count: 41,
    desc: 'Compress, resize, crop, convert, and edit images entirely in your browser using the...',
    tools: ['Image Compressor', 'Image Resizer', 'Background Remover'],
    color: '#F0FDFA',
    iconColor: '#14B8A6',
  },
  {
    icon: '🎨',
    name: 'CSS & Design',
    count: 41,
    desc: 'Generate CSS gradients, box shadows, border radii, and more with visual editors...',
    tools: ['Color Picker', 'CSS Gradient Generator', 'Tailwind Color Reference'],
    color: '#FDF4FF',
    iconColor: '#D946EF',
  },
  {
    icon: '🔧',
    name: 'Fun & Utility',
    count: 36,
    desc: 'Random generators, productivity tools, games, and creative utilities. From coin...',
    tools: ['Meme Generator', 'Wheel Spinner', 'Random Name Picker'],
    color: '#F8FAFC',
    iconColor: '#64748B',
  },
  {
    icon: '📝',
    name: 'Text Tools',
    count: 32,
    desc: 'Count words, convert text case, analyze readability, convert text to speech, and...',
    tools: ['Text to Speech', 'Speech to Text', 'Word Counter & Analyzer'],
    color: '#F0FDF4',
    iconColor: '#22C55E',
  },
  {
    icon: '🔒',
    name: 'Security Tools',
    count: 27,
    desc: 'Generate strong passwords, create QR codes, compute file hashes, and encrypt...',
    tools: ['QR Code Generator', 'Password Generator', 'MD5 Hash Generator'],
    color: '#FFFBEB',
    iconColor: '#F59E0B',
  },
  {
    icon: '🕐',
    name: 'Date & Time',
    count: 23,
    desc: 'Convert timestamps, calculate date differences, set countdown timers, and wor...',
    tools: ['Countdown Timer', 'Pomodoro Timer', 'Time Card Calculator'],
    color: '#EFF6FF',
    iconColor: '#60A5FA',
  },
]

export default function Categories() {
  return (
    <section style={{
      width: '100%',
      backgroundColor: '#FFFFFF',
      padding: '80px 6vw',
    }}>

      {/* Heading */}
      <p style={{
        textAlign: 'center',
        fontSize: '11px',
        fontWeight: '700',
        letterSpacing: '2px',
        color: '#999999',
        marginBottom: '48px',
      }}>
        PICK YOUR CATEGORY
      </p>

      {/* Grid */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
      }}>
        {categories.map((cat) => (
          <div key={cat.name}
            style={{
              border: '1px solid #E5E5E5',
              borderRadius: '16px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              backgroundColor: '#FFFFFF',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = cat.iconColor
              e.currentTarget.style.boxShadow = `0 4px 20px rgba(0,0,0,0.06)`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#E5E5E5'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {/* Icon + Name */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '12px',
            }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                backgroundColor: cat.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
              }}>
                {cat.icon}
              </div>
              <div>
                <p style={{
                  fontSize: '15px',
                  fontWeight: '700',
                  color: '#000000',
                  marginBottom: '2px',
                }}>
                  {cat.name}
                </p>
                <p style={{
                  fontSize: '13px',
                  color: cat.iconColor,
                  fontWeight: '500',
                }}>
                  {cat.count} tools
                </p>
              </div>
            </div>

            {/* Description */}
            <p style={{
              fontSize: '13px',
              color: '#666666',
              lineHeight: '1.5',
              marginBottom: '16px',
            }}>
              {cat.desc}
            </p>

            {/* Tools List */}
            <ul style={{
              listStyle: 'none',
              padding: 0,
              marginBottom: '16px',
            }}>
              {cat.tools.map((tool) => (
                <li key={tool} style={{
                  fontSize: '13px',
                  color: '#444444',
                  padding: '3px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: cat.iconColor,
                    flexShrink: 0,
                  }}/>
                  {tool}
                </li>
              ))}
            </ul>

            {/* Browse Link */}
            <a href="#" style={{
              fontSize: '13px',
              fontWeight: '600',
              color: cat.iconColor,
              textDecoration: 'none',
            }}>
              Browse all {cat.count} →
            </a>

          </div>
        ))}
      </div>
    </section>
  )
}