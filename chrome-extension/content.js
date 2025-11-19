// Listens for messages posted into the page and forwards to backend
window.addEventListener('message', async (event) => {
  if (event.source !== window) return;
  if (event.data?.type === 'EXTENSION_SCRAPE_PAYLOAD') {
    try {
      const { text, title, url } = event.data.payload;
      await fetch('http://localhost:5000/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, title, url })
      });
      alert('Scraped and sent to backend');
    } catch (err) {
      console.error('Failed to send scraped data', err);
      alert('Failed to send scraped data: ' + err.message);
    }
  }
});
