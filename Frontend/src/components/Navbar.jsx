import { useState } from 'react'

export default function Navbar({ onSearch, searchValue }) {
  return (
    <nav style={{
      background: 'var(--primary)',
      padding: '0 32px',
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 12px rgba(0,0,0,.18)',
      position: 'sticky',
      top: 0,
      zIndex: 100, 
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36,
          background: 'var(--accent)',
          borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: 18, color: 'var(--primary)',
        }}>N</div>
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 18, lineHeight: 1.1 }}>Nexa Bank</div>
          <div style={{ color: 'rgba(255,255,255,.55)', fontSize: 11 }}>Admin Portal</div>
        </div>
      </div>

      {/* Search */}
      <div className="hide-mobile" style={{ flex: 1, maxWidth: 360, margin: '0 32px' }}>
        <input
          className="form-input"
          style={{ background: 'rgba(255,255,255,.12)', border: '1.5px solid rgba(255,255,255,.2)', color: '#fff', width: '100%' }}
          placeholder="  Search by account number or name..."
          value={searchValue}
          onChange={e => onSearch(e.target.value)}
        />
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Sakshi Agarwal</div>
          <div style={{ color: 'rgba(255,255,255,.55)', fontSize: 12 }}>Account Manager</div>
        </div>
        <div style={{
          width: 38, height: 38,
          background: 'var(--accent)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, color: 'var(--primary)',
        }}>A</div>
      </div>
    </nav>
  )
}
