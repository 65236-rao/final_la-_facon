import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Download, RotateCcw, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import ImageComparison from '../components/ImageComparison'

export default function Results() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [downloadError, setDownloadError] = useState('')
  const isMock = Boolean(state?.result?.mock)
  if (!state?.original || !state?.generated) {
    return <main className="result-empty"><h1>No result to show</h1><p>Return to the studio to create a virtual try-on preview.</p><Link className="primary-button" to="/try-on">Open studio</Link></main>
  }

  async function downloadResult() {
    setDownloadError('')
    try {
      let href = state.generated
      if (!state.generated.startsWith('blob:')) {
        const response = await fetch(state.generated)
        if (!response.ok) throw new Error('The result file could not be downloaded.')
        const blob = await response.blob()
        href = URL.createObjectURL(blob)
      }
      const link = document.createElement('a')
      link.href = href
      link.download = `la-facon-${state.result?.job_id || 'preview'}.jpg`
      document.body.appendChild(link)
      link.click()
      link.remove()
      if (href !== state.generated) window.setTimeout(() => URL.revokeObjectURL(href), 1000)
    } catch (error) {
      setDownloadError(error.message || 'The result could not be downloaded.')
    }
  }

  return (
    <main className="results-page">
      <div className="results-heading">
        <div>
          <p className="eyebrow"><CheckCircle2 size={15} /> {isMock ? 'Mock flow complete' : 'Preview ready'}</p>
          <h1>{isMock ? 'Preview test result' : 'Your virtual view'}</h1>
        </div>
        <span className="mock-label">{isMock ? 'Mock preview — not AI generated' : 'Backend result'}</span>
      </div>
      {isMock && (
        <div className="mock-notice" role="status">
          <strong>No AI image was generated.</strong>
          <span>This is a frontend mock flow. Connect VITE_TRYON_API_URL to the backend to receive a generated result.</span>
        </div>
      )}
      <div className="results-layout">
        {isMock ? (
          <section className="mock-comparison" aria-label="Mock preview inputs">
            <figure>
              <img src={state.original} alt="Uploaded person photograph" />
              <figcaption>Uploaded photograph</figcaption>
            </figure>
            <figure>
              <img src={state.product.image} alt={state.product.name} />
              <figcaption>{state.product.name}</figcaption>
            </figure>
          </section>
        ) : (
          <section className="comparison-column">
            <ImageComparison original={state.original} generated={state.generated} />
          </section>
        )}
        <aside className="result-details">
          <span className="step-index">03</span>
          <h2>Selected piece</h2>
          <div className="result-product"><img src={state.product.image} alt={state.product.name} /><div><h3>{state.product.name}</h3><p>{state.product.subcategory}</p></div></div>
          <div className="result-actions">
            <button className="try-button" type="button" onClick={downloadResult} disabled={isMock}>
              <Download size={18} /> {isMock ? 'Mock result — not downloadable' : 'Download result'}
            </button>
            <button className="secondary-button" type="button" onClick={() => navigate('/try-on', { state: { person: state.person, selected: state.product } })}><RotateCcw size={18} /> Try again</button>
            <button className="secondary-button" type="button" onClick={() => navigate('/try-on', { state: { person: state.person, selected: null } })}>Change product</button>
          </div>
          {downloadError && <p className="form-error" role="alert">{downloadError}</p>}
          {state.result?.job_id && <p className="job-id">Reference {state.result.job_id}</p>}
        </aside>
      </div>
    </main>
  )
}
