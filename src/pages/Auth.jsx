import { useState } from 'react'
import { Eye, EyeOff, LoaderCircle, ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { logIn, signUp, useAuth } from '../services/auth'

export default function AuthPage({ mode }) {
  const isLogin = mode === 'login'
  const navigate = useNavigate()
  const { saveSession } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.')
      return
    }
    if (!isLogin && !form.name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!isLogin && form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      const session = isLogin
        ? await logIn({ email: form.email.trim(), password: form.password })
        : await signUp({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      saveSession(session)
      navigate('/try-on')
    } catch (err) {
      setError(err.message || 'We could not complete your request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-mobile-logo"><Logo /></div>
        <p className="eyebrow">{isLogin ? 'Welcome back' : 'Join La Façon'}</p>
        <h1 id="auth-title">{isLogin ? 'Log in to your account' : 'Create your account'}</h1>
        <p className="auth-lede">{isLogin ? 'Continue your fitting journey.' : 'Save your place in the virtual fitting room.'}</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              <span>Full name</span>
              <input name="name" type="text" autoComplete="name" value={form.name} onChange={updateField} placeholder="Your name" />
            </label>
          )}
          <label>
            <span>Email address</span>
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} placeholder="you@example.com" />
          </label>
          <label>
            <span>Password</span>
            <div className="password-field">
              <input name="password" type={showPassword ? 'text' : 'password'} autoComplete={isLogin ? 'current-password' : 'new-password'} value={form.password} onChange={updateField} placeholder="At least 6 characters" />
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          {!isLogin && (
            <label>
              <span>Confirm password</span>
              <input name="confirmPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={form.confirmPassword} onChange={updateField} placeholder="Repeat your password" />
            </label>
          )}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? <><LoaderCircle className="spin" size={18} /> Please wait</> : <>{isLogin ? 'Log in' : 'Create account'} <ArrowRight size={18} /></>}
          </button>
        </form>
        <p className="auth-switch">
          {isLogin ? 'New to La Façon?' : 'Already have an account?'}
          <Link to={isLogin ? '/signup' : '/login'}>{isLogin ? ' Create an account' : ' Log in'}</Link>
        </p>
      </section>
      <aside className="auth-editorial" aria-label="La Façon virtual fitting">
        <div className="auth-editorial-image">
          <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1100&q=88" alt="Elegant fashion editorial" />
        </div>
        <div className="auth-editorial-copy">
          <Logo inverse />
          <p>See it on you.<br /><em>Before it is yours.</em></p>
        </div>
      </aside>
    </main>
  )
}
