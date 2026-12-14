import { Check } from 'lucide-react'

export default function ProductCard({ product, selected, onSelect }) {
  return (
    <button className={`product-card ${selected ? 'is-selected' : ''}`} type="button" onClick={() => onSelect(product)} aria-pressed={selected}>
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {selected && <span className="selected-badge"><Check size={14} /> Selected</span>}
      </div>
      <div className="product-meta">
        <div>
          <h3>{product.name}</h3>
          <span>{product.subcategory} · {product.targetRegion}</span>
          {!product.tryOnSupported && <small className="catalog-preview-only">Preview only</small>}
        </div>
        <strong>{product.price}</strong>
      </div>
    </button>
  )
}
