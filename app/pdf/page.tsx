'use client'
import Image from 'next/image'

export default function PDFPage() {
  return (
    <main style={{ backgroundColor: '#FFFFFF' }}>

      {/* ===== SECTION 1 - HERO ===== */}
      <section style={{
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        padding: '4% 4%',
        boxSizing: 'border-box',
      }}>

        <div style={{
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '5%',
        }}>

          {/* Left Content */}
          <div
            className="hero-left"
            style={{
              flex: '1 1 40%',
              maxWidth: '50%',
            }}
          >
            <h1 style={{
              color: '#1A1A1A',
              marginBottom: '3%',
              whiteSpace: 'nowrap',
            }}>
              We make PDF easy.
            </h1>

            <p className="p-sec-f" style={{
              color: '#555555',
              marginBottom: '5%',
              maxWidth: '90%',
            }}>
              All the tools you'll need to be more productive and work smarter with documents.
            </p>

            <div style={{
              display: 'flex',
              gap: '2%',
              flexWrap: 'wrap',
            }}>
              <a href="#" style={{
                background: '#2563EB',
                color: '#FFFFFF',
                padding: '14px 28px',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '700',
                textDecoration: 'none',
                display: 'inline-block',
                whiteSpace: 'nowrap',
              }}>
                Start Free Trial
              </a>
              <a href="#" style={{
                background: 'transparent',
                color: '#2563EB',
                padding: '14px 28px',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '700',
                border: '2px solid #2563EB',
                textDecoration: 'none',
                display: 'inline-block',
                whiteSpace: 'nowrap',
              }}>
                Explore All PDF Tools
              </a>
            </div>
          </div>

          {/* Right - Image - Hidden on Mobile */}
          <div
            className="hero-image"
            style={{
              flex: '1 1 40%',
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}
          >
            <Image
              src="/images/homepage/Homepage Image.png"
              alt="PDF Editor Illustration"
              width={680}
              height={520}
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
              }}
              priority
            />
          </div>

        </div>
      </section>

{/* ===== SECTION 2 - MOST POPULAR PDF TOOLS ===== */}
<section style={{
  width: '100%',
  backgroundColor: '#FFFFFF',
  padding: '4% 4%',
  boxSizing: 'border-box',
}}>

  {/* Heading */}
  <div style={{ textAlign: 'center', marginBottom: '4%' }}>
    <h2 style={{ marginBottom: '12px' }}>
      Most Popular PDF Tools
    </h2>
    <p className="p-sec-s">
      30 tools to convert, compress, and edit PDFs for free. Try it out today!
    </p>
  </div>

  {/* Grid */}
  <div style={{
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginBottom: '40px',
  }}>
    {[
      {
        bg: '#3B82F6',
        icon: 'W',
        isText: true,
        name: 'PDF to Word',
        desc: 'Convert PDFs to editable Word documents',
      },
      {
        bg: '#8B5CF6',
        icon: '🔀',
        isText: false,
        name: 'Merge PDF',
        desc: 'Combine multiple PDFs into one unified document',
      },
      {
        bg: '#F59E0B',
        icon: '🖼️',
        isText: false,
        name: 'JPG to PDF',
        desc: 'Transform JPG, PNG, BMP, GIF, and TIFF images to PDF',
      },
      {
        bg: '#EC4899',
        icon: '✍️',
        isText: false,
        name: 'Sign PDF',
        desc: 'Create an electronic signature and sign your documents.',
      },
      {
        bg: '#10B981',
        icon: 'T',
        isText: true,
        name: 'Edit PDF',
        desc: 'Add text, shapes, images and freehand annotations to your PDF',
      },
      {
        bg: '#EF4444',
        icon: '⊠',
        isText: false,
        name: 'Compress PDF',
        desc: 'Reduce the size of your PDF without losing quality',
      },
    ].map((tool) => (
      <div
        key={tool.name}
        style={{
          border: '1px solid #E5E7EB',
          borderRadius: '12px',
          padding: '24px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          backgroundColor: '#FFFFFF',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'
          e.currentTarget.style.borderColor = '#D1D5DB'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = 'none'
          e.currentTarget.style.borderColor = '#E5E7EB'
        }}
      >
        {/* Icon */}
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '10px',
          backgroundColor: tool.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: tool.isText ? '18px' : '24px',
          color: '#FFFFFF',
          fontWeight: '900',
          flexShrink: 0,
        }}>
          {tool.icon}
        </div>

        {/* Text */}
        <div style={{ flex: 1 }}>
          <h5 style={{ marginBottom: '6px' }}>
            {tool.name}
          </h5>
          <p className="p-sec-t">
            {tool.desc}
          </p>
        </div>

        {/* Arrow */}
        <svg
          width="20" height="20"
          fill="none"
          stroke="#CCCCCC"
          strokeWidth="2"
          viewBox="0 0 24 24"
          style={{ flexShrink: 0 }}
        >
          <path d="m9 18 6-6-6-6"/>
        </svg>

      </div>
    ))}
  </div>

  {/* Button */}
  <div style={{ textAlign: 'center' }}>
    <a href="#" style={{
      display: 'inline-block',
      background: '#2563EB',
      color: '#FFFFFF',
      padding: '14px 32px',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: '700',
      textDecoration: 'none',
    }}>
      See All PDF Tools
    </a>
  </div>

</section>




    </main>
  )
}



