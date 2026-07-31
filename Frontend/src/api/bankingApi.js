import axios from 'axios'

// All requests go to /api/v1/... which Vite proxies to http://localhost:8080
const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// Response interceptor — unwraps the { success, message, data } envelope
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

// ── Account APIs ─────────────────────────────────────────────────────────────

export const getAllAccounts = () =>
  api.get('/accounts')

export const getAccount = (accountNumber) =>
  api.get(`/accounts/${accountNumber}`)

export const createAccount = (data) =>
  api.post('/accounts', data)

export const deposit = (accountNumber, amount) =>
  api.post(`/accounts/${accountNumber}/deposit`, { amount })

export const withdraw = (accountNumber, amount) =>
  api.post(`/accounts/${accountNumber}/withdraw`, { amount })

export const deleteAccount = (accountNumber) =>
  api.delete(`/accounts/${accountNumber}`)
