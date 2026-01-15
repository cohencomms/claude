const UNSPLASH_API_URL = 'https://api.unsplash.com/search/photos'

// Free Unsplash demo access key - for production, users should get their own
const DEMO_ACCESS_KEY = 'demo' // This will use Unsplash's demo mode

export async function fetchUnsplashImage(query) {
  try {
    // Get API key from environment or use demo mode
    const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY || DEMO_ACCESS_KEY

    const params = new URLSearchParams({
      query: query,
      per_page: 1,
      orientation: 'landscape'
    })

    const response = await fetch(`${UNSPLASH_API_URL}?${params}`, {
      headers: {
        'Authorization': `Client-ID ${accessKey}`
      }
    })

    if (!response.ok) {
      console.error('Unsplash API error:', response.status)
      // Return a placeholder image if Unsplash fails
      return `https://source.unsplash.com/800x600/?${encodeURIComponent(query)}`
    }

    const data = await response.json()

    if (data.results && data.results.length > 0) {
      return data.results[0].urls.regular
    }

    // Fallback to Unsplash source API
    return `https://source.unsplash.com/800x600/?${encodeURIComponent(query)}`
  } catch (error) {
    console.error('Error fetching image from Unsplash:', error)
    // Return a placeholder
    return `https://source.unsplash.com/800x600/?${encodeURIComponent(query)}`
  }
}
