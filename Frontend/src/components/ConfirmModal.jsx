import { useState } from 'react'
import { deleteAccount } from '../api/bankingApi'

export default function ConfirmModal({ account, onClose, onSuccess, toast }) {
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    setLoading(true)
    try {
      await deleteAccount(account.accountNumber)
      toast(`Account ${account.accountNumber} closed.`, 'info')
      onSuccess()
      onClose()
    } catch (err) {
      toast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 420 }}>
        <div className="modal-header">
          <h2 style={{ color: 'var(--danger)' }}> Close Account</h2>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: '4px 10px', fontSize: 20 }}>✕</button>
        </div>
        <div className="modal-body" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}></div>
          <p style={{ fontSize: 16, color: 'var(--text-dark)', marginBottom: 8 }}>
            Are you sure you want to close this account?
          </p>
          <p style={{ fontWeight: 700, color: 'var(--primary)' }}>{account.accountHolderName}</p>
          <p style={{ fontSize: 13, color: 'var(--text-mid)', fontFamily: 'monospace' }}>#{account.accountNumber}</p>
          <p style={{ marginTop: 12, fontSize: 13, color: 'var(--danger)', background: '#fee2e2', borderRadius: 8, padding: '10px 14px' }}>
            This action is permanent and cannot be undone.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose} disabled={loading}>Cancel</button>
          <button className="btn btn-danger" onClick={handleDelete} disabled={loading}>
            {loading ? <><span className="spinner" /> Closing...</> : ' Yes, Close Account'}
          </button>
        </div>
      </div>
    </div>
  )
}
