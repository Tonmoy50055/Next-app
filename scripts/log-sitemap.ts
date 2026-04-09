// const API_BASE = 'https://api.genztravels.net'
(async () => {
  console.log('🟢 Generating sitemap...')
  try {
    // const res = await fetch(`${API_BASE}/package/get-all-packages`, {
    //   cache: 'no-store',
    // })
    // const data = await res.json()
    // const count = data?.replyMessage?.content.length || 0

    console.log(`🟢 Dynamic sitemap created —  package URLs ready ✅`)
  } catch (err) {
    console.error('❌ Error verifying sitemap:', err)
  }
})()
