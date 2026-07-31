import { useState, useEffect, useCallback } from 'react'
import { getAllAccounts } from './api/bankingApi'
import Navbar              from './components/Navbar'
import StatsBar            from './components/StatsBar'
import AccountCard         from './components/AccountCard'
import CreateAccountModal  from './components/CreateAccountModal'
import TransactionModal    from './components/TransactionModal'
import AccountDetailModal  from './components/AccountDetailModal'
import ConfirmModal        from './components/ConfirmModal'
import { useToast, ToastContainer } from './components/Toast'

export default function App() {
  const [accounts, setAccounts]       = useState([])
  const [loading, setLoading]         = useState(true)
  const [search, setSearch]           = useState('')
  const [filter, setFilter]           = useState('ALL')   // ALL | SAVINGS | CURRENT
  const { toasts, toast }             = useToast()

  // Modal state
  const [showCreate, setShowCreate]   = useState(false)
  const [txModal, setTxModal]         = useState(null)    // { account, type: 'deposit'|'withdraw' }
  const [detailModal, setDetailModal] = useState(null)
  const [confirmModal, setConfirmModal] = useState(null)

  // ── Fetch all accounts ───────────────────────────────────────────────────
  const loadAccounts = useCallback(async () => {
    try {
      const res = await getAllAccounts()
      setAccounts(res.data || [])
    } catch (err) {
      toast('Could not connect to the server. Is Spring Boot running?', 'error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadAccounts() }, [loadAccounts])

  // ── Filtered accounts ────────────────────────────────────────────────────
  const filtered = accounts.filter(a => {
    const matchSearch = !search ||
      a.accountHolderName.toLowerCase().includes(search.toLowerCase()) ||
      a.accountNumber.includes(search) ||
      a.email.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'ALL' || a.accountType === filter
    return matchSearch && matchFilter
  })

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <>
      <ToastContainer toasts={toasts} />

      <Navbar onSearch={setSearch} searchValue={search} />

      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>

        {/* Page title row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>
              Account Dashboard
            </h1>
            <p style={{ color: 'var(--text-light)', fontSize: 14 }}>
              Manage all bank accounts from one place
            </p>
          </div>
          <button className="btn btn-primary" style={{ fontSize: 15, padding: '12px 24px' }}
            onClick={() => setShowCreate(true)}>
            + Open New Account
          </button>
        </div>

        {/* Stats */}
        {!loading && <StatsBar accounts={accounts} />}

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {['ALL', 'SAVINGS', 'CURRENT'].map(f => (
            <button key={f}
              className={`btn ${filter === f ? 'btn-primary' : 'btn-outline'}`}
              style={{ fontSize: 13, padding: '7px 18px' }}
              onClick={() => setFilter(f)}>
              {f === 'ALL' ? ' All' : f === 'SAVINGS' ? 'Savings' : 'Current'}
            </button>
          ))}
          {search && (
            <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text-mid)', alignSelf: 'center' }}>
              {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"
            </span>
          )}
        </div>

        {/* Loading state */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div className="spinner spinner-dark" style={{ width: 40, height: 40, margin: '0 auto 16px' }} />
            <p style={{ color: 'var(--text-mid)' }}>Loading accounts...</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="card" style={{ padding: '60px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}></div>
            <h3 style={{ color: 'var(--primary)', marginBottom: 8 }}>
              {search ? 'No accounts found' : 'No accounts yet'}
            </h3>
            <p style={{ color: 'var(--text-mid)', marginBottom: 20 }}>
              {search ? `No results for "${search}". Try a different search.` : 'Open your first bank account to get started.'}
            </p>
            {!search && (
              <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
                + Open First Account
              </button>
            )}
          </div>
        )}

        {/* Account grid */}
        {!loading && filtered.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {filtered.map(account => (
              <AccountCard
                key={account.id}
                account={account}
                onDeposit={a  => setTxModal({ account: a, type: 'deposit' })}
                onWithdraw={a => setTxModal({ account: a, type: 'withdraw' })}
                onDelete={a   => setConfirmModal(a)}
                onView={a     => setDetailModal(a)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      {showCreate && (
        <CreateAccountModal
          onClose={() => setShowCreate(false)}
          onSuccess={loadAccounts}
          toast={toast}
        />
      )}
      {txModal && (
        <TransactionModal
          account={txModal.account}
          type={txModal.type}
          onClose={() => setTxModal(null)}
          onSuccess={loadAccounts}
          toast={toast}
        />
      )}
      {detailModal && (
        <AccountDetailModal
          account={detailModal}
          onClose={() => setDetailModal(null)}
          onDeposit={a  => setTxModal({ account: a, type: 'deposit' })}
          onWithdraw={a => setTxModal({ account: a, type: 'withdraw' })}
        />
      )}
      {confirmModal && (
        <ConfirmModal
          account={confirmModal}
          onClose={() => setConfirmModal(null)}
          onSuccess={loadAccounts}
          toast={toast}
        />
      )}
    </>
  )
}
