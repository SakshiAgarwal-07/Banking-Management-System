import { useState } from 'react'
import { deposit, withdraw } from '../api/bankingApi'

export default function TransactionModal({ account, type, onClose, onSuccess, toast }) {
  const [amount, setAmount]   = useState('')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const isDeposit = type === 'deposit'
  const color     = isDeposit ? 'var(--success)' : 'var(--danger)'
  const icon      = isDeposit ? '' : ''
  const label     = isDeposit ? 'Deposit' : 'Withdraw'

  const handleSubmit = async () => {
    const val = parseFloat(amount)
    if (!amount || isNaN(val) || val <= 0) {
      setError('Enter a valid amount greater than 0')
      return
    }
    if (!isDeposit && val > account.balance) {
      setError(`Insufficient funds. Available: ₹${account.balance.toLocaleString('en-IN')}`)
      return
    }

    setLoading(true)
    try {
      const fn = isDeposit ? deposit : withdraw
      await fn(account.accountNumber, val)
      toast(`${label} of ₹${val.toLocaleString('en-IN')} successful!`, 'success')
      onSuccess()
      onClose()
    } catch (err) {
      toast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  // Quick amount buttons
  const quickAmounts = [500, 1000, 2000, 5000]

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 style={{ color }}>{icon} {label} Money</h2>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: '4px 10px', fontSize: 20 }}>✕</button>
        </div>

        <div className="modal-body">
          {/* Account Info */}
          <div style={{ background: 'var(--primary-pale)', borderRadius: 'var(--radius-sm)', padding: '14px 16px' }}>
            <div style={{ fontSize: 13, color: 'var(--text-mid)', marginBottom: 4 }}>Account</div>
            <div style={{ fontWeight: 700, color: 'var(--primary)' }}>{account.accountHolderName}</div>
            <div style={{ fontSize: 13, color: 'var(--text-mid)' }}>#{account.accountNumber}</div>
            <div style={{ marginTop: 8, fontWeight: 600, color: 'var(--success)' }}>
              Balance: ₹{account.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
          </div>

          {/* Amount input */}
          <div className="form-group">
            <label className="form-label">Amount (₹)</label>
            <input
              className={`form-input ${error ? 'error' : ''}`}
              type="number" min="0.01" step="0.01"
              placeholder="Enter amount..."
              value={amount}
              onChange={e => { setAmount(e.target.value); setError('') }}
              style={{ fontSize: 20, fontWeight: 700, textAlign: 'center' }}
              autoFocus
            />
            {error && <span className="form-error">{error}</span>}
          </div>

          {/* Quick pick buttons */}
          <div>
            <div className="form-label" style={{ marginBottom: 8 }}>Quick Select</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {quickAmounts.map(q => (
                <button key={q} className="btn btn-outline"
                  style={{ flex: 1, minWidth: 70, fontSize: 13 }}
                  onClick={() => { setAmount(q); setError('') }}>
                  ₹{q.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose} disabled={loading}>Cancel</button>
          <button
            className="btn"
            style={{ background: color, color: '#fff' }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? <><span className="spinner" /> Processing...</> : `${icon} Confirm ${label}`}
          </button>
        </div>
      </div>
    </div>
  )
}
