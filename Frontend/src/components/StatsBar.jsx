export default function StatsBar({ accounts }) {
  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0)
  const savings  = accounts.filter(a => a.accountType === 'SAVINGS').length
  const current  = accounts.filter(a => a.accountType === 'CURRENT').length

  const stats = [
    { 
      label: 'Total Accounts', 
      value: accounts.length, 
      color: '#0f2a5e',
    },
    { 
      label: 'Total Deposits',  
      value: `Rs.${totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 
      color: '#0a7a3e',
    },
    { 
      label: 'Savings Accounts', 
      value: savings, 
      color: '#5b21b6',
    },
    { 
      label: 'Current Accounts', 
      value: current, 
      color: '#b45309',
    },
  ]

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: 16, 
      marginBottom: 28 
    }}>
      {stats.map(stat => (
        <div key={stat.label} className="card" style={{ padding: '20px 24px' }}>
          <div style={{ 
            fontSize: 13, 
            color: 'var(--text-light)', 
            fontWeight: 500, 
            marginBottom: 8,
            textTransform: 'uppercase',
            letterSpacing: '.04em'
          }}>
            {stat.label}
          </div>
          <div style={{ 
            fontSize: 28, 
            fontWeight: 800, 
            color: stat.color,
            marginBottom: 12,
          }}>
            {stat.value}
          </div>
          <div style={{ 
            height: 3, 
            background: stat.color,
            borderRadius: 4, 
            width: '100%',
            opacity: 0.85,
          }} />
        </div>
      ))}
    </div>
  )
}