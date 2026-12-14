import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, ArrowRight, X, Eye, EyeOff } from 'lucide-react'
import { authApi } from '../services/api'

export default function AuthPromptModal({
  open,
  onClose,
  onConfirm,
  onSuccess,
  title = 'Sign In Required',
  message = 'Please sign in or create an account to proceed.',
  productKey = 'dara',
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [otpStep, setOtpStep] = useState(false)
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!open) {
      setOtpStep(false)
      setOtp('')
      setError('')
      setPassword('')
    }
  }, [open])

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        onClose?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  // Resolve Product Badge & Tag
  const getProductMeta = (key) => {
    switch (key) {
      case 'dara':
        return {
          name: 'Dara Healthcare',
          tag: 'GERIATRIC HARDWARE',
          color: 'text-amber-700 bg-amber-50 border-amber-200/80',
          dot: 'bg-amber-500',
        }
      case 'aura':
        return {
          name: 'Aura Physical AI',
          tag: 'EDGE SILICON',
          color: 'text-sky-700 bg-sky-50 border-sky-200/80',
          dot: 'bg-sky-500',
        }
      case 'ananda-residential':
        return {
          name: 'Ananda Living',
          tag: 'RESIDENTIAL PHYSICS',
          color: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
          dot: 'bg-emerald-500',
        }
      case 'ananda':
      default:
        return {
          name: 'Ananda GeoSpatial',
          tag: 'COMMERCIAL URBAN PHYSICS',
          color: 'text-neutral-700 bg-neutral-100 border-neutral-200/80',
          dot: 'bg-neutral-500',
        }
    }
  }

  const meta = getProductMeta(productKey)

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const cleanEmail = email.trim()
    if (!cleanEmail || !password) {
      setError('Please enter both email and password.')
      return
    }
    setLoading(true)
    try {
      const data = await authApi.login(cleanEmail, password, productKey || 'ananda')
      if (data.requiresOtp) {
        setOtpStep(true)
        setOtp('')
      } else if (data.user) {
        onSuccess?.(data.user)
      }
    } catch (err) {
      setError(err.message || 'Sign in failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (otp.trim().length !== 6) {
      setError('Please enter the 6-digit verification code.')
      return
    }
    setLoading(true)
    try {
      const data = await authApi.verifyOtp(email.trim(), otp.trim(), productKey || 'ananda')
      if (data.user) {
        onSuccess?.(data.user)
      }
    } catch (err) {
      setError(err.message || 'Invalid verification code.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          {/* Backdrop with Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.8 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-white rounded-2xl sm:rounded-3xl border border-black/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] overflow-hidden z-10 text-left font-sans"
          >
            {/* Top Bar Header */}
            <div className="px-6 py-4 bg-neutral-950 text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className={`w-2 h-2 rounded-full ${meta.dot} animate-pulse`} />
                <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-neutral-300">
                  {meta.tag}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer group flex items-center justify-center"
                aria-label="Close dialog"
              >
                <X size={16} className="transition-transform duration-300 group-hover:rotate-90" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2.5 py-1 text-[11px] font-mono tracking-wide rounded-md border ${meta.color}`}>
                  {meta.name}
                </span>
              </div>

              <div className="flex items-start gap-3.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200/80 flex items-center justify-center text-neutral-900 flex-shrink-0">
                  <Lock size={18} strokeWidth={2} />
                </div>
                <div>
                  <h3
                    id="auth-modal-title"
                    className="text-lg sm:text-xl font-normal text-neutral-950 tracking-tight font-['Inter'] uppercase leading-snug"
                  >
                    {otpStep ? 'Verify Email Code' : title}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                    {otpStep ? `Enter the 6-digit code sent to ${email.trim()}` : message}
                  </p>
                </div>
              </div>

              {error && (
                <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {error}
                </div>
              )}

              {!otpStep ? (
                <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 pr-10 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col-reverse sm:flex-row items-center gap-2.5">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl border border-neutral-200 hover:bg-neutral-100 text-neutral-700 hover:text-black text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer text-center"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:flex-1 px-5 py-3 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-mono uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-sm disabled:opacity-50"
                    >
                      <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={onConfirm}
                      className="text-xs text-neutral-500 hover:text-neutral-900 underline cursor-pointer bg-transparent border-0"
                    >
                      New user or Google Sign-In? Open full login page
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleOtpSubmit} className="space-y-4">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit code"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-3 text-center text-base font-mono tracking-[0.3em] text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none"
                  />
                  <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setOtpStep(false)}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl border border-neutral-200 hover:bg-neutral-100 text-neutral-700 text-xs font-mono uppercase tracking-wider cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:flex-1 px-5 py-3 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-mono uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <span>{loading ? 'Verifying...' : 'Verify & Continue'}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
