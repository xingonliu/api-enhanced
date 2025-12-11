/**
 * Vercel Speed Insights Client-side Initialization
 * This script initializes Vercel Speed Insights for performance monitoring
 */

(function () {
  // Only run on client-side (browser environment)
  if (typeof window === 'undefined') {
    return
  }

  // Import and initialize Speed Insights
  try {
    // Dynamic import for better compatibility
    import('@vercel/speed-insights').then(function (module) {
      if (module.inject) {
        module.inject()
      }
    }).catch(function (error) {
      console.warn('Failed to load Vercel Speed Insights:', error)
    })
  } catch (error) {
    console.warn('Vercel Speed Insights initialization error:', error)
  }
})()
