import { useRef, useState } from 'react'
import { ImagePlus, RefreshCw, Trash2, ShieldCheck } from 'lucide-react'

export default function ImageUpload({ value, onChange, label = 'Upload your photo' }) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [preview, setPreview] = useState(value?.url || '')

  function handleFile(file) {
    setError('')
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPG, PNG, or WEBP image.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Image must be smaller than 10 MB.')
      return
    }
    if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview)
    const url = URL.createObjectURL(file)
    setPreview(url)
    onChange({ file, url })
  }

  function removeImage() {
    if (preview) URL.revokeObjectURL(preview)
    setPreview('')
    setError('')
    onChange(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  function handleDrop(event) {
    event.preventDefault()
    setDragging(false)
    handleFile(event.dataTransfer.files?.[0])
  }

  return (
    <div className="upload-block">
      <div className="upload-heading">
        <div><span className="step-index">01</span><h2>{label}</h2></div>
        {preview && <span className="ready-label"><ShieldCheck size={14} /> Ready</span>}
      </div>
      <input ref={inputRef} className="visually-hidden" id="person-upload" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" onChange={(e) => handleFile(e.target.files?.[0])} />
      {preview ? (
        <div className="upload-preview">
          <img src={preview} alt="Your uploaded try-on photograph" />
          <div className="upload-actions">
            <button type="button" onClick={() => inputRef.current?.click()}><RefreshCw size={16} /> Replace</button>
            <button type="button" onClick={removeImage}><Trash2 size={16} /> Remove</button>
          </div>
        </div>
      ) : (
        <label
          className={`upload-dropzone ${dragging ? 'is-dragging' : ''}`}
          htmlFor="person-upload"
          onDragOver={(event) => event.preventDefault()}
          onDragEnter={(event) => { event.preventDefault(); setDragging(true) }}
          onDragLeave={(event) => { event.preventDefault(); setDragging(false) }}
          onDrop={handleDrop}
        >
          <span className="upload-icon"><ImagePlus size={24} /></span>
          <strong>Choose a photograph</strong>
          <span>or drag and drop it here</span>
          <small>JPG, PNG or WEBP · max 10 MB</small>
        </label>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  )
}
