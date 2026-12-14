import { Component, useEffect } from 'react'
import { BrowserRouter, HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import TryOn from './pages/TryOn'
import Results from './pages/Results'
import AuthPage from './pages/Auth'
import { AuthProvider } from './services/auth'

function NotFound() {
  return (
    <main className="result-empty">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="primary-button" to="/">Return home</Link>
    </main>
  )
}

function RouteScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash)
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="result-empty">
          <h1>Something went wrong</h1>
          <p>Reload the page or return to the try-on studio.</p>
          <Link className="primary-button" to="/try-on">Open try-on studio</Link>
        </main>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter

  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <RouteScrollManager />
          <div className="app-shell">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/try-on" element={<TryOn />} />
              <Route path="/results" element={<Results />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/signup" element={<AuthPage mode="signup" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </div>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  )
}
