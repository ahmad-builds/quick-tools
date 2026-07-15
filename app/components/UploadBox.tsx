'use client'
import { useState, useRef } from 'react'

interface Props {
  title: string
  description: string
  formats: { label: string; color: string; text: string }[]
  accept: string
  multiple?: boolean
  onFiles: (files: File[]) => void
}

export default function UploadBox({
  title,
  description,
  formats,
  accept,
  multiple = false,
  onFiles,
}: Props) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const dropped = Array.from(e.dataTransfer.files)
    if (dropped.length > 0) onFiles(dropped)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFiles(Array.from(e.target.files))
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      style={{
        width: '100%',
        minHeight: '420px',
        backgroundColor: isDragging ? '#DBEAFE' : '#EAF0FF',
        border: `2px dashed ${isDragging ? '#2563EB' : '#C7D2FE'}`,
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        padding: '5%',
        boxSizing: 'border-box',
      }}
    >
      {/* Hidden Input */}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        style={{ display: 'none' }}
      />

      {/* Cloud Upload Icon */}
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1A2E6E"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ marginBottom: '32px' }}
      >
        <path d="M17.5 10H17A5 5 0 0 0 7 10h-.5A4.5 4.5 0 0 0 2 14.5V15a4 4 0 0 0 4 4h1"/>
        <path d="M12 12v9"/>
        <path d="M9 18l3-3 3 3"/>
      </svg>

      {/* Button Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '28px',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(37,99,235,0.35)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={() => inputRef.current?.click()}
          style={{
            background: '#2563EB',
            color: '#FFFFFF',
            padding: '14px 28px',
            fontSize: '16px',
            fontWeight: '700',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: '"Source Sans 3", sans-serif',
            whiteSpace: 'nowrap',
          }}
        >
          <svg
            width="20" height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="16"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          Select files
        </button>
        <button
          onClick={() => inputRef.current?.click()}
          style={{
            background: '#1D4ED8',
            color: '#FFFFFF',
            padding: '14px 16px',
            border: 'none',
            borderLeft: '1px solid #3B82F6',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"Source Sans 3", sans-serif',
          }}
        >
          <svg
            width="18" height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
      </div>

      {/* Description */}
      <p style={{
        fontSize: '17px',
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: '12px',
        textAlign: 'center',
        fontFamily: '"Source Sans 3", sans-serif',
      }}>
        {description}
      </p>

      {/* Formats */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        <span style={{
          fontSize: '15px',
          color: '#555555',
          fontFamily: '"Source Sans 3", sans-serif',
        }}>
          Supported formats:
        </span>
        {formats.map(f => (
          <span
            key={f.label}
            style={{
              backgroundColor: f.color,
              color: f.text,
              padding: '3px 12px',
              borderRadius: '5px',
              fontSize: '13px',
              fontWeight: '700',
              fontFamily: '"Source Sans 3", sans-serif',
            }}
          >
            {f.label}
          </span>
        ))}
      </div>
    </div>
  )
}