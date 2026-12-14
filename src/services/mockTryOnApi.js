export function mockTryOn(personFile, _clothingFile, personUrl) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        job_id: `LF-${Date.now()}`,
        status: 'completed',
        result_image_url: personUrl || URL.createObjectURL(personFile),
        mock: true,
      })
    }, 2200)
  })
}
