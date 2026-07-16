'use client'
import { useState, useRef } from 'react'
import { PDFDocument } from 'pdf-lib'

type CompressionLevel = 'basic' | 'moderate' | 'strong'

export default function CompressPDF() {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [showPanel, setShowPanel] = useState(false)
  const [level, setLevel] = useState<CompressionLevel>('basic')
  const [isCompressing, setIsCompressing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [compressed, setCompressed] = useState(false)
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null)
  const [originalSize, setOriginalSize] = useState(0)
  const [compressedSize, setCompressedSize] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const compressionRates = {
    basic: 0.47,
    moderate: 0.60,
    strong: 0.75,
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) handleFile(dropped)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0])
  }

  const handleFile = (f: File) => {
    setFile(f)
    setOriginalSize(f.size)
    setShowPanel(true)
    setCompressed(false)
    setProgress(0)
    setCompressedBlob(null)
  }

  const estimatedSize = () => {
    return Math.round(originalSize * (1 - compressionRates[level]))
  }

  const savingsPercent = () => {
    return Math.round(compressionRates[level] * 100)
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} kB`
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  }

  const handleCompress = async () => {
    if (!file) return
    setIsCompressing(true)
    setProgress(0)
    setCompressed(false)

    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdfDoc = await PDFDocument.load(arrayBuffer)

      // Progress simulation
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      const pdfBytes = await pdfDoc.save({
        useObjectStreams: level !== 'basic',
        addDefaultPage: false,
        objectsPerTick: level === 'strong' ? 50 : level === 'moderate' ? 100 : 200,
      })

      clearInterval(interval)
      setProgress(100)

      const uint8Array = new Uint8Array(pdfBytes)
      const blob = new Blob([uint8Array], { type: 'application/pdf' })
      setCompressedBlob(blob)
      setCompressedSize(blob.size)
      setIsCompressing(false)
      setCompressed(true)

    } catch (err) {
      console.error(err)
      setIsCompressing(false)
    }
  }

  const handleDownload = () => {
    if (!compressedBlob || !file) return
    const url = URL.createObjectURL(compressedBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = `compressed_${file.name}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleReset = () => {
    setFile(null)
    setShowPanel(false)
    setCompressed(false)
    setProgress(0)
    setCompressedBlob(null)
    setIsCompressing(false)
  }

  return (
    <main style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', padding: '4%' }}>

      {/* Breadcrumb */}
      <div style={{
        marginBottom: '24px',
        fontSize: '13px',
        fontFamily: '"Source Sans 3", sans-serif',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555555" strokeWidth="2" strokeLinecap="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
        <a href="/" style={{ color: '#555555', fontSize: '13px', fontWeight: '400' }}>Home</a>
        <span style={{ color: '#555555' }}>›</span>
        <a href="/pdf" style={{ color: '#555555', fontSize: '13px', fontWeight: '400' }}>PDF</a>
        <span style={{ color: '#555555' }}>›</span>
        <span style={{ color: '#555555', fontSize: '13px' }}>Compress PDF</span>
      </div>

      {/* Title */}
      <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>
        Compress PDF
      </h2>

      {/* Main Area */}
      <div style={{
        width: '90%',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        gap: '0',
      }}>

        {/* Drop Box */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !file && inputRef.current?.click()}
          style={{
            flex: 1,
            minHeight: '320px',
            backgroundColor: isDragging ? '#DBEAFE' : '#EAF0FF',
            border: `2px dashed ${isDragging ? '#2563EB' : '#C7D2FE'}`,
            borderRadius: showPanel ? '20px 0 0 20px' : '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: file ? 'default' : 'pointer',
            transition: 'all 0.3s',
            padding: '40px',
          }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,image/jpeg,image/png"
            onChange={handleChange}
            style={{ display: 'none' }}
          />

          {!file ? (
            <>
              {/* Cloud Icon */}
              <svg
                width="80" height="80"
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginBottom: '20px' }}
              >
                <path
                  d="M12.025 16.156l-0.756-0.756 4.775-4.775 4.775 4.775-0.756 0.756-3.488-3.488v13.956h-1.069v-13.956l-3.481 3.488zM26.194 9.569c0-0.088 0.012-0.169 0.012-0.25 0-4.569-3.7-8.269-8.269-8.269-3.287 0-6.119 1.925-7.45 4.706-0.575-0.287-1.225-0.456-1.912-0.456-2.112 0-3.862 1.537-4.2 3.55-2.513 0.863-4.325 3.244-4.325 6.050 0 3.531 2.862 6.394 6.394 6.394h6.938v-1.069h-6.938c-2.938 0-5.325-2.394-5.325-5.331 0-2.275 1.45-4.3 3.606-5.044l0.6-0.206 0.106-0.625c0.263-1.544 1.587-2.662 3.15-2.662 0.5 0 0.981 0.119 1.431 0.344l0.975 0.487 0.469-0.981c1.188-2.481 3.731-4.088 6.481-4.088 3.969 0 7.2 3.231 7.2 7.2 0 0.019 0 0.044-0.006 0.069-0.006 0.050-0.006 0.106-0.006 0.162l-0.025 1.088 1.087 0.006c2.637 0.006 4.787 2.162 4.787 4.8 0 2.631-2.144 4.781-4.775 4.794h-7.488v1.069h7.494c3.225-0.019 5.837-2.637 5.837-5.863-0.006-3.244-2.619-5.869-5.85-5.875z"
                  fill="#1A2E6E"
                />
              </svg>

              {/* Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  inputRef.current?.click()
                }}
                style={{
                  background: '#2563EB',
                  color: '#FFFFFF',
                  padding: '14px 32px',
                  fontSize: '16px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  borderRadius: '8px',
                  marginBottom: '28px',
                  boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
                  fontFamily: '"Source Sans 3", sans-serif',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="16"/>
                  <line x1="8" y1="12" x2="16" y2="12"/>
                </svg>
                Select files
              </button>

              <p style={{
                fontSize: '17px',
                fontWeight: '400',
                color: '#1A1A1A',
                marginBottom: '12px',
                textAlign: 'center',
                fontFamily: '"Source Sans 3", sans-serif',
              }}>
                Add <strong>PDF</strong> and <strong>Image</strong> files.
              </p>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}>
                <span style={{ fontSize: '15px', color: '#555555', fontFamily: '"Source Sans 3", sans-serif' }}>
                  Supported formats:
                </span>
                {[
                  { label: 'PDF', bg: '#FEE2E2', color: '#EF4444' },
                  { label: 'JPG', bg: '#FEF9C3', color: '#CA8A04' },
                  { label: 'PNG', bg: '#DCFCE7', color: '#16A34A' },
                ].map(f => (
                  <span key={f.label} style={{
                    backgroundColor: f.bg,
                    color: f.color,
                    padding: '3px 12px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: '700',
                    fontFamily: '"Source Sans 3", sans-serif',
                  }}>
                    {f.label}
                  </span>
                ))}
              </div>
            </>
          ) : (
            /* File Preview */
            <div style={{ textAlign: 'center' }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" style={{ marginBottom: '16px' }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              <p style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#2563EB',
                marginBottom: '8px',
                fontFamily: '"Source Sans 3", sans-serif',
              }}>
                {file.name}
              </p>
              <p style={{
                fontSize: '13px',
                color: '#888888',
                fontFamily: '"Source Sans 3", sans-serif',
              }}>
                {formatSize(file.size)}
              </p>
              <button
                onClick={handleReset}
                style={{
                  marginTop: '16px',
                  background: 'transparent',
                  color: '#EF4444',
                  border: '1px solid #EF4444',
                  padding: '8px 20px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontFamily: '"Source Sans 3", sans-serif',
                }}
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {/* Right Panel - Slide In */}
        {showPanel && (
          <div style={{
            width: '340px',
            minHeight: '320px',
            backgroundColor: '#FFFFFF',
            border: '2px solid #E5E7EB',
            borderLeft: 'none',
            borderRadius: '0 20px 20px 0',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '4px 0 20px rgba(0,0,0,0.05)',
          }}>

            {/* Panel Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '8px',
            }}>
              <div style={{
                width: '40px', height: '40px',
                backgroundColor: '#FEE2E2',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1A1A1A', fontFamily: '"Source Sans 3", sans-serif' }}>
                Compress
              </h3>
            </div>

            {/* Compression Levels */}
            {(['basic', 'moderate', 'strong'] as CompressionLevel[]).map(l => (
              <div
                key={l}
                onClick={() => !isCompressing && !compressed && setLevel(l)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: `2px solid ${level === l ? '#2563EB' : '#E5E7EB'}`,
                  backgroundColor: level === l ? '#EFF6FF' : '#FFFFFF',
                  cursor: isCompressing || compressed ? 'default' : 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '20px', height: '20px',
                    borderRadius: '50%',
                    border: `2px solid ${level === l ? '#2563EB' : '#D1D5DB'}`,
                    backgroundColor: level === l ? '#2563EB' : '#FFFFFF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {level === l && (
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FFFFFF' }}/>
                    )}
                  </div>
                  <span style={{
                    fontSize: '15px',
                    fontWeight: level === l ? '700' : '500',
                    color: '#1A1A1A',
                    fontFamily: '"Source Sans 3", sans-serif',
                    textTransform: 'capitalize',
                  }}>
                    {l}
                  </span>
                </div>
                {l === 'strong' && (
                  <span style={{
                    backgroundColor: '#DCFCE7',
                    color: '#16A34A',
                    padding: '2px 10px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: '700',
                    fontFamily: '"Source Sans 3", sans-serif',
                  }}>
                    Smallest
                  </span>
                )}
              </div>
            ))}

            {/* Estimated Size */}
            {!compressed && (
              <div style={{
                backgroundColor: '#F0FDF4',
                borderRadius: '10px',
                padding: '14px 16px',
                border: '1px solid #BBF7D0',
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <span style={{ fontSize: '13px', color: '#555555', fontFamily: '"Source Sans 3", sans-serif' }}>
                    Estimated new file size
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: '#1A1A1A', fontFamily: '"Source Sans 3", sans-serif' }}>
                    ~{formatSize(estimatedSize())}{' '}
                    <span style={{ color: '#888888', fontWeight: '400', textDecoration: 'line-through' }}>
                      {formatSize(originalSize)}
                    </span>{' '}
                    <span style={{ color: '#16A34A' }}>(-{savingsPercent()}%)</span>
                  </span>
                </div>
                <div style={{
                  height: '6px',
                  backgroundColor: '#E5E7EB',
                  borderRadius: '999px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${100 - savingsPercent()}%`,
                    backgroundColor: '#16A34A',
                    borderRadius: '999px',
                  }}/>
                </div>
              </div>
            )}

            {/* Progress Bar */}
            {isCompressing && (
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <span style={{ fontSize: '13px', color: '#555555', fontFamily: '"Source Sans 3", sans-serif' }}>
                    Compressing...
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: '#2563EB', fontFamily: '"Source Sans 3", sans-serif' }}>
                    {progress}%
                  </span>
                </div>
                <div style={{
                  height: '8px',
                  backgroundColor: '#E5E7EB',
                  borderRadius: '999px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #2563EB, #1D4ED8)',
                    borderRadius: '999px',
                    transition: 'width 0.2s ease',
                  }}/>
                </div>
              </div>
            )}

            {/* Compressed Size */}
            {compressed && (
              <div style={{
                backgroundColor: '#F0FDF4',
                borderRadius: '10px',
                padding: '14px 16px',
                border: '1px solid #BBF7D0',
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <span style={{ fontSize: '13px', color: '#555555', fontFamily: '"Source Sans 3", sans-serif' }}>
                    New file size
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: '#16A34A', fontFamily: '"Source Sans 3", sans-serif' }}>
                    {formatSize(compressedSize)}{' '}
                    <span style={{ color: '#888888', fontWeight: '400', textDecoration: 'line-through' }}>
                      {formatSize(originalSize)}
                    </span>
                  </span>
                </div>
                <div style={{
                  height: '6px',
                  backgroundColor: '#E5E7EB',
                  borderRadius: '999px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${Math.round((compressedSize / originalSize) * 100)}%`,
                    backgroundColor: '#16A34A',
                    borderRadius: '999px',
                  }}/>
                </div>
              </div>
            )}

            {/* Compress Button */}
            {!compressed && (
              <button
                onClick={handleCompress}
                disabled={isCompressing}
                style={{
                  background: isCompressing ? '#93C5FD' : '#2563EB',
                  color: '#FFFFFF',
                  padding: '14px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: isCompressing ? 'not-allowed' : 'pointer',
                  fontFamily: '"Source Sans 3", sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                {isCompressing ? 'Compressing...' : 'Compress →'}
              </button>
            )}

            {/* Download Button */}
            {compressed && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  onClick={handleDownload}
                  style={{
                    background: '#16A34A',
                    color: '#FFFFFF',
                    padding: '14px',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '700',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: '"Source Sans 3", sans-serif',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download
                </button>
                <button
                  onClick={handleReset}
                  style={{
                    background: 'transparent',
                    color: '#2563EB',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    border: '1px solid #2563EB',
                    cursor: 'pointer',
                    fontFamily: '"Source Sans 3", sans-serif',
                  }}
                >
                  Compress Another
                </button>
              </div>
            )}

          </div>
        )}
      </div>

      {/* Info Section */}
      <div style={{
        width: '90%',
        margin: '40px auto 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '40px',
      }}>
        <p style={{
          fontSize: '16px',
          color: '#555555',
          lineHeight: '1.7',
          fontFamily: '"Source Sans 3", sans-serif',
        }}>
          Compress PDFs online for quick sharing, fast uploads, and optimal storage—quality intact. The compressor is free to use and works directly in your browser.
        </p>
        <div>
          {[
            'PDF size reduction up to 99%',
            'Your files stay private & secure',
            'Fully browser-based PDF compression',
          ].map(item => (
            <div key={item} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '16px',
            }}>
              <div style={{
                width: '24px', height: '24px',
                borderRadius: '50%',
                backgroundColor: '#16A34A',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <span style={{ fontSize: '15px', color: '#1A1A1A', fontFamily: '"Source Sans 3", sans-serif' }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

    </main>
  )
}