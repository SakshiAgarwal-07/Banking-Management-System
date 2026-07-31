import { useState } from 'react'
import { createAccount } from '../api/bankingApi'

const initialForm = {
  accountHolderName: '',
  email: '',
  initialDeposit: '',
  accountType: 'SAVINGS',
}

export default function CreateAccountModal({ onClose, onSuccess, toast }) {
  const [form, setForm]     = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.accountHolderName.trim() || form.accountHolderName.length < 2)
      e.accountHolderName = 'Name must be at least 2 characters'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      e.email = 'Enter a valid email address'
    if (form.initialDeposit === '' || isNaN(form.initialDeposit) || Number(form.initialDeposit) < 0)
      e.initialDeposit = 'Enter a valid deposit amount (0 or more)'
    return e
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }

    setLoading(true)
    try {
      await createAccount({
        ...form,
        initialDeposit: parseFloat(form.initialDeposit),
      })
      toast('Account created successfully! ', 'success')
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
      <div className="modal">
        <div className="modal-header">
          <h2>Open New Account</h2>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: '4px 10px', fontSize: 20 }}>✕</button>
        </div>

        <div className="modal-body">
          {/* Name */}
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className={`form-input ${errors.accountHolderName ? 'error' : ''}`}
              name="accountHolderName" placeholder="e.g. Rahul Sharma"
              value={form.accountHolderName} onChange={handleChange} />
            {errors.accountHolderName && <span className="form-error">{errors.accountHolderName}</span>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className={`form-input ${errors.email ? 'error' : ''}`}
              name="email" type="email" placeholder="e.g. rahul@example.com"
              value={form.email} onChange={handleChange} />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          {/* Account Type */}
          <div className="form-group">
            <label className="form-label">Account Type</label>
            <select className="form-input form-select"
              name="accountType" value={form.accountType} onChange={handleChange}>
              <option value="SAVINGS"> Savings Account</option>
              <option value="CURRENT"> Current Account</option>
            </select>
          </div>

          {/* Initial Deposit */}
          <div className="form-group">
            <label className="form-label">Initial Deposit (₹)</label>
            <input className={`form-input ${errors.initialDeposit ? 'error' : ''}`}
              name="initialDeposit" type="number" min="0" step="0.01" placeholder="e.g. 5000"
              value={form.initialDeposit} onChange={handleChange} />
            {errors.initialDeposit && <span className="form-error">{errors.initialDeposit}</span>}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose} disabled={loading}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? <><span className="spinner" /> Creating...</> : '✓ Create Account'}
          </button>
        </div>
      </div>
    </div>
  )
}
