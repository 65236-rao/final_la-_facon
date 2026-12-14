import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Search, ArrowRight, LoaderCircle, X } from 'lucide-react'
import ImageUpload from '../components/ImageUpload'
import ProductCard from '../components/ProductCard'
import { categories } from '../data/categories'
import { products } from '../data/products'
import { submitTryOn } from '../services/tryOnApi'

export default function TryOn() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [person, setPerson] = useState(state?.person || null)
  const [selected, setSelected] = useState(state?.selected || null)
  const [category, setCategory] = useState('all')
  const [audience, setAudience] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const filtered = useMemo(() => products.filter((product) => {
    const categoryMatch = category === 'all' || product.category === category
    const audienceMatch = audience === 'All' || product.audiences.includes(audience)
    const searchMatch = `${product.name} ${product.subcategory}`.toLowerCase().includes(search.toLowerCase())
    return categoryMatch && audienceMatch && searchMatch
  }), [category, audience, search])

  async function handleTryOn() {
    if (!person || !selected || loading) return
    setLoading(true)
    setError('')
    try {
      const garmentResponse = await fetch(selected.image)
      if (!garmentResponse.ok) throw new Error('The selected clothing image could not be downloaded.')
      const garmentBlob = await garmentResponse.blob()
      const extension = garmentBlob.type === 'image/png' ? 'png' : garmentBlob.type === 'image/webp' ? 'webp' : 'jpg'
      const clothingFile = new File([garmentBlob], `${selected.id}.${extension}`, { type: garmentBlob.type || 'image/jpeg' })
      const result = await submitTryOn(person.file, clothingFile)
      navigate('/results', { state: { original: person.url, generated: result.result_image_url, result, product: selected, person } })
    } catch (err) {
      setError(err.message || 'We could not process this try-on. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="studio">
      <div className="studio-heading">
        <div><p className="eyebrow">Try-on studio</p><h1>Build your look</h1></div>
        <div className="studio-steps" aria-label="Try-on progress"><span className="active">1 Photo</span><span className={selected ? 'active' : ''}>2 Product</span><span>3 Result</span></div>
      </div>
      {!import.meta.env.VITE_TRYON_API_URL && (
        <div className="mock-notice compact" role="status">
          <strong>Try-on service not configured</strong>
          <span>Set VITE_TRYON_API_URL in the Vercel project environment variables to enable image generation.</span>
        </div>
      )}
      <div className="studio-layout">
        <aside className="person-column">
          <ImageUpload value={person} onChange={setPerson} />
          <div className="privacy-note"><strong>Photo privacy</strong><p>Your photo is used only for the try-on you request. For child-related uploads, guardian authorization is required.</p></div>
        </aside>
        <section className="catalog-column">
          <div className="catalog-heading"><div><span className="step-index">02</span><h2>Choose a piece</h2></div><span>{filtered.length} pieces</span></div>
          <div className="catalog-tools">
            <label className="search-box"><Search size={17} /><span className="visually-hidden">Search products</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search the collection" /></label>
            <label className="audience-select"><span className="visually-hidden">Audience</span><select value={audience} onChange={(e) => setAudience(e.target.value)}><option>All</option>{['Gender-neutral','Men','Women','Boys','Girls','Babies','Toddlers','Children','Teenagers','Senior men','Senior women'].map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div className="category-tabs" aria-label="Product categories">
            {categories.map((item) => <button type="button" className={category === item.id ? 'active' : ''} key={item.id} onClick={() => setCategory(item.id)}>{item.label}</button>)}
          </div>
          {filtered.length ? (
            <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} selected={selected?.id === product.id} onSelect={setSelected} />)}</div>
          ) : (
            <div className="empty-state"><p>No pieces match these filters.</p><button type="button" onClick={() => { setCategory('all'); setAudience('All'); setSearch('') }}>Clear filters</button></div>
          )}
        </section>
        <aside className="selection-panel">
          <div className="selection-heading"><span>Selection</span>{selected && <button type="button" aria-label="Remove selected product" onClick={() => setSelected(null)}><X size={16} /></button>}</div>
          {selected ? (
            <>
              <img className="selection-image" src={selected.image} alt={selected.name} />
              <h3>{selected.name}</h3>
              <p>{selected.subcategory} · {selected.price}</p>
              <p>Target region: {selected.targetRegion}</p>
              <p className={selected.tryOnSupported ? 'support-label supported' : 'support-label unsupported'}>
                {selected.tryOnSupported ? 'Clothing try-on supported by the proposed contract' : 'Preview catalog only — backend support not confirmed'}
              </p>
              <button className="try-button" type="button" disabled={!person || loading || !selected.tryOnSupported || !import.meta.env.VITE_TRYON_API_URL} onClick={handleTryOn}>
                {loading ? <><LoaderCircle className="spin" size={18} /> Generating preview</> : <>Try it on <ArrowRight size={18} /></>}
              </button>
              {loading && <p className="selection-hint" role="status" aria-live="polite">Uploading both images and waiting for the try-on result. Keep this page open until it finishes.</p>}
            </>
          ) : (
            <div className="selection-empty"><span>—</span><p>Select a piece to begin</p></div>
          )}
          {!person && <p className="selection-hint">Add a photo before continuing</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </aside>
      </div>
    </main>
  )
}
