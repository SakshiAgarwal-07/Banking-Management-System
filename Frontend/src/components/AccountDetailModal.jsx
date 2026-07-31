export default function AccountDetailModal({ account, onClose, onDeposit, onWithdraw }) {
  const rows = [
    { label: 'Account Number',  value: account.accountNumber, mono: true },
    { label: 'Account Holder',  value: account.accountHolderName },
    { label: 'Email',           value: account.email },
    { label: 'Account Type',    value: account.accountType },
    { label: 'Opened On',       value: new Date(account.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
  ]

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 520 }}>
        <div className="modal-header">
          <h2>📋 Account Details</h2>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: '4px 10px', fontSize: 20 }}>✕</button>
        </div>

        <div className="modal-body">
          {/* Balance hero */}
          <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
            borderRadius: 'var(--radius-sm)',
            padding: '24px',
            textAlign: 'center',
            color: '#fff',
          }}>
            <div style={{ fontSize: 13, opacity: .7, marginBottom: 6 }}>AVAILABLE BALANCE</div>
            <div style={{ fontSize: 36, fontWeight: 800 }}>
              ₹{account.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
          </div>

          {/* Detail table */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
            {rows.map((row, i) => (
              <div key={row.label} style={{
                display: 'flex',
                padding: '12px 16px',
                background: i % 2 === 0 ? 'var(--white)' : 'var(--bg)',
                borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{ width: 140, fontSize: 13, color: 'var(--text-mid)', fontWeight: 500, flexShrink: 0 }}>{row.label}</div>
                <div style={{ fontWeight: 600, color: 'var(--text-dark)', fontFamily: row.mono ? 'monospace' : 'inherit' }}>{row.value}</div>
              </div>
            ))}
          </div>

          {/* Quick action buttons */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-success" style={{ flex: 1 }} onClick={() => { onClose(); onDeposit(account) }}>
              ⬆ Deposit
            </button>
            <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => { onClose(); onWithdraw(account) }}>
              ⬇ Withdraw
            </button>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}
