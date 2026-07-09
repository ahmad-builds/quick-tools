'use client'
import { useState } from 'react'
import Link from 'next/link'

const menus = [
  {
    name: 'Menu 1',
    featured: [
      { title: 'Sub Menu 1', desc: 'Description for sub menu 1' },
      { title: 'Sub Menu 2', desc: 'Description for sub menu 2' },
      { title: 'Sub Menu 3', desc: 'Description for sub menu 3' },
      { title: 'Sub Menu 4', desc: 'Description for sub menu 4' },
    ],
    others: [
      'Other Tool 1', 'Other Tool 2',
      'Other Tool 3', 'Other Tool 4',
      'Other Tool 5', 'Other Tool 6',
      'Other Tool 7',
    ],
  },
  {
    name: 'Menu 2',
    featured: [
      { title: 'Sub Menu 1', desc: 'Description for sub menu 1' },
      { title: 'Sub Menu 2', desc: 'Description for sub menu 2' },
      { title: 'Sub Menu 3', desc: 'Description for sub menu 3' },
      { title: 'Sub Menu 4', desc: 'Description for sub menu 4' },
    ],
    others: [
      'Other Tool 1', 'Other Tool 2',
      'Other Tool 3', 'Other Tool 4',
      'Other Tool 5', 'Other Tool 6',
    ],
  },
  {
    name: 'Menu 3',
    featured: [
      { title: 'Sub Menu 1', desc: 'Description for sub menu 1' },
      { title: 'Sub Menu 2', desc: 'Description for sub menu 2' },
      { title: 'Sub Menu 3', desc: 'Description for sub menu 3' },
      { title: 'Sub Menu 4', desc: 'Description for sub menu 4' },
    ],
    others: [
      'Other Tool 1', 'Other Tool 2',
      'Other Tool 3', 'Other Tool 4',
      'Other Tool 5', 'Other Tool 6',
    ],
  },
  {
    name: 'Menu 4',
    featured: [
      { title: 'Sub Menu 1', desc: 'Description for sub menu 1' },
      { title: 'Sub Menu 2', desc: 'Description for sub menu 2' },
      { title: 'Sub Menu 3', desc: 'Description for sub menu 3' },
      { title: 'Sub Menu 4', desc: 'Description for sub menu 4' },
    ],
    others: [
      'Other Tool 1', 'Other Tool 2',
      'Other Tool 3', 'Other Tool 4',
      'Other Tool 5', 'Other Tool 6',
    ],
  },
]

type Theme = 'system' | 'light' | 'dark'

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [theme, setTheme] = useState<Theme>('system')

  return (
    <nav style={{
      width: '100%',
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid #E5E5E5',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 24px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>

        {/* Logo */}
        <Link href="/" style={{
          fontSize: '20px',
          fontWeight: '800',
          color: '#000000',
          letterSpacing: '-1px',
        }}>
          Quick<span style={{ color: 'var(--green)' }}>Tools</span>
        </Link>

        {/* Menus */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
        }}>
          {menus.map((menu) => (
            <div key={menu.name}
              onMouseEnter={() => setActiveMenu(menu.name)}
              onMouseLeave={() => setActiveMenu(null)}
              style={{ position: 'relative' }}
            >
              {/* Menu Button */}
              <button style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '8px 14px',
                background: activeMenu === menu.name ? '#F5F5F5' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                color: '#000000',
                borderRadius: '8px',
              }}>
                {menu.name}
                <svg width="14" height="14" fill="none" stroke="#666" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>

              {/* Dropdown */}
              {activeMenu === menu.name && (
                <div style={{
                  position: 'fixed',
                  top: '60px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E5E5',
                  borderRadius: '16px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
                  display: 'flex',
                  minWidth: '700px',
                  overflow: 'hidden',
                }}>

                  {/* Left - Featured */}
                  <div style={{
                    width: '320px',
                    padding: '16px',
                    borderRight: '1px solid #F0F0F0',
                  }}>
                    <p style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#999999',
                      padding: '4px 8px 12px',
                      letterSpacing: '0.8px',
                    }}>
                      FEATURED TOOLS
                    </p>
                    {menu.featured.map((item) => (
                      <Link key={item.title} href="#"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          padding: '10px 12px',
                          borderRadius: '10px',
                          textDecoration: 'none',
                          marginBottom: '2px',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F5F5F5')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                      >
                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#000000' }}>
                          {item.title}
                        </span>
                        <span style={{ fontSize: '12px', color: '#888888', marginTop: '2px' }}>
                          {item.desc}
                        </span>
                      </Link>
                    ))}
                  </div>

                  {/* Right - Others */}
                  <div style={{ flex: 1, padding: '16px' }}>
                    <p style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#999999',
                      padding: '4px 8px 12px',
                      letterSpacing: '0.8px',
                    }}>
                      OTHER TOOLS
                    </p>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '2px',
                    }}>
                      {menu.others.map((item) => (
                        <Link key={item} href="#"
                          style={{
                            padding: '10px 12px',
                            fontSize: '14px',
                            fontWeight: '500',
                            color: '#000000',
                            borderRadius: '8px',
                            textDecoration: 'none',
                          }}
                          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F5F5F5')}
                          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                        >
                          {item}
                        </Link>
                      ))}
                    </div>

                    {/* All Tools Link */}
                    <div style={{
                      borderTop: '1px solid #F0F0F0',
                      marginTop: '12px',
                      paddingTop: '12px',
                      paddingLeft: '12px',
                    }}>
                      <Link href="#" style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: '#000000',
                        border: '1px solid #E0E0E0',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        display: 'inline-block',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F5F5F5')}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                      >
                        All {menu.name} Tools &gt;
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Theme Toggle */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#F5F5F5',
          borderRadius: '10px',
          padding: '4px',
          gap: '2px',
        }}>
          {(['system', 'light', 'dark'] as Theme[]).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '500',
                backgroundColor: theme === t ? '#FFFFFF' : 'transparent',
                color: theme === t ? '#000000' : '#888888',
                boxShadow: theme === t ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.2s',
              }}
            >
              {t === 'system' ? '💻 System' : t === 'light' ? '☀️ Light' : '🌙 Dark'}
            </button>
          ))}
        </div>

      </div>
    </nav>
  )
}