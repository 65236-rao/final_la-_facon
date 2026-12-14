import { ArrowRight, ShieldCheck, ScanLine, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Virtual fitting, reimagined</p>
          <h1>See it on you.<br /><em>Before it is yours.</em></h1>
          <p className="hero-lede">Discover how every piece feels, fits, and belongs—through an elegant photo-based virtual try-on experience.</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/try-on">Start trying <ArrowRight size={18} /></Link>
            <Link className="text-button" to="/#how-it-works">Explore the process</Link>
          </div>
          <div className="hero-proof"><span>Private photo handling</span><span>Made for every style</span></div>
        </div>
        <div className="hero-art" aria-label="Fashion editorial virtual try-on preview">
          <div className="hero-image-main">
            <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=88" alt="Editorial fashion model in a neutral tailored look" />
            <div className="tryon-chip"><Sparkles size={15} /> Virtual preview</div>
          </div>
          <div className="hero-image-small">
            <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=88" alt="Detail of a premium leather jacket" />
          </div>
          <div className="editorial-index">01 — 26</div>
        </div>
      </section>

      <section className="category-strip" aria-label="Featured categories">
        {[
          ['Clothing', 'photo-1490481651871-ab68de25d43d'],
          ['Accessories', 'photo-1617038220319-276d3cfab638'],
          ['Footwear', 'photo-1549298916-b41d501d3772'],
        ].map(([name, id], index) => (
          <Link className="category-feature" key={name} to="/try-on">
            <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=82`} alt="" />
            <span><b>0{index + 1}</b>{name}</span>
            <ArrowRight size={18} />
          </Link>
        ))}
      </section>

      <section className="process-section" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">How it works</p>
          <h2>Three steps. One remarkable view.</h2>
        </div>
        <div className="process-grid">
          <article><span className="process-number">01</span><div className="process-icon"><ShieldCheck /></div><h3>Add a photograph</h3><p>Upload a clear, front-facing photo. Your original stays private and under your control.</p></article>
          <article><span className="process-number">02</span><div className="process-icon"><ScanLine /></div><h3>Choose a piece</h3><p>Explore an inclusive wardrobe across clothing, jewelry, eyewear, footwear, and more.</p></article>
          <article><span className="process-number">03</span><div className="process-icon"><Sparkles /></div><h3>Preview the look</h3><p>Submit the pair to the try-on service and compare the original with your generated preview.</p></article>
        </div>
      </section>
    </main>
  )
}
