export default function AccountCard({ account, onDeposit, onWithdraw, onDelete, onView }) {
  const initials = account.accountHolderName
    .split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  const avatarColors = ['#1a3c6e', '#7c3aed', '#059669', '#d97706', '#dc2626']
  const avatarColor  = avatarColors[account.id % avatarColors.length]

  return (
    <div className="card" style={{ overflow: 'hidden', transition: 'box-shadow .2s', cursor: 'default' }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
    >
      {/* Card top stripe */}
      <div style={{ height: 5, background: `linear-gradient(90deg, ${avatarColor}, var(--primary-light))` }} />

      <div style={{ padding: '20px 20px 16px' }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{
            width: 46, height: 46, borderRadius: '50%',
            background: avatarColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: 16, flexShrink: 0,
          }}>{initials}</div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-dark)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {account.accountHolderName}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-light)' }}>{account.email}</div>
          </div>

          <span className={`badge badge-${account.accountType.toLowerCase()}`}>
            {account.accountType}
          </span>
        </div>

        {/* Account number */}
        <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 2 }}>Account Number</div>
          <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 15, color: 'var(--primary)', letterSpacing: '.08em' }}>
            {account.accountNumber}
          </div>
        </div>

        {/* Balance */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 4 }}>Available Balance</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--success)', lineHeight: 1 }}>
            ₹{account.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
        </div>

        {/* Actions */}
     <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          <button
            className="btn btn-success"
            style={{ flex: 1, fontSize: 13, padding: '8px 12px' }}
            onClick={() => onDeposit(account)}>
            Deposit
          </button>
          <button
            className="btn btn-danger"
            style={{ flex: 1, fontSize: 13, padding: '8px 12px' }}
            onClick={() => onWithdraw(account)}>
            Withdraw
          </button>
        </div>

         <div style={{ display: 'flex', gap: 8 }}>
          <button
            className="btn btn-outline"
            style={{ flex: 3, fontSize: 13, padding: '7px 12px' }}
            onClick={() => onView(account)}>
            Details
          </button>
          <button
            className="btn btn-ghost"
            style={{ flex: 1, fontSize: 13, padding: '7px 8px', color: 'var(--danger)', border: '1.5px solid var(--danger)', borderRadius: 'var(--radius-sm)' }}
            onClick={() => onDelete(account)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
