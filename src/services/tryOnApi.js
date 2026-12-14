function responseErrorMessage(text) {
  if (!text) return ''
  try {
    const payload = JSON.parse(text)
    return payload.error || payload.message || ''
  } catch {
    return text.slice(0, 500)
  }
}

export async function submitTryOn(personFile, clothingFile) {
  const endpoint = import.meta.env.VITE_TRYON_API_URL
  if (!endpoint) {
    throw new Error('The try-on service is not configured. Please try again later.')
  }
  if (!(personFile instanceof File) || !(clothingFile instanceof File)) {
    throw new Error('Please upload a person photo and choose a clothing image.')
  }

  const formData = new FormData()
  formData.append('person', personFile, personFile.name || 'person.jpg')
  formData.append('garment', clothingFile, clothingFile.name || 'garment.jpg')

  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      cache: 'no-store',
      credentials: 'omit',
      headers: { Accept: 'image/jpeg, image/*' },
      redirect: 'follow',
    })
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error('The try-on request was cancelled before the backend returned a result.')
    }
    if (error instanceof TypeError) {
      throw new Error('The try-on connection ended before the backend returned an image. The public backend tunnel is likely timing out while FASHN is generating the result.')
    }
    throw error
  }

  if (!response.ok) {
    const detail = responseErrorMessage(await response.text().catch(() => ''))
    if (response.status === 524) {
      throw new Error('The try-on generation exceeded the public tunnel response limit. The backend may still be processing it, but it could not return the image through this connection.')
    }
    if (response.status === 504) {
      throw new Error('The try-on gateway timed out before the generated image was returned.')
    }
    if (response.status === 502 || response.status === 503) {
      throw new Error('The try-on backend is temporarily unavailable. Please try again when the service is running.')
    }
    throw new Error(detail || `The try-on service returned HTTP ${response.status}.`)
  }

  const imageBlob = await response.blob()
  if (!imageBlob.size) {
    throw new Error('The try-on service returned an empty image.')
  }

  const jpegBlob = imageBlob.type === 'image/jpeg'
    ? imageBlob
    : new Blob([await imageBlob.arrayBuffer()], { type: 'image/jpeg' })

  return {
    status: 'completed',
    result_image_url: URL.createObjectURL(jpegBlob),
    result_blob: jpegBlob,
    content_type: 'image/jpeg',
  }
}
