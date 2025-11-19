document.getElementById('scrapeBtn').addEventListener('click', async () => {
  const status = document.getElementById('status');
  status.textContent = 'Scraping...';
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  // execute a small script in page context to read visible text
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      const text = document.body.innerText || '';
      const title = document.title || '';
      const url = location.href;
      // post to content script
      window.postMessage({ type: 'EXTENSION_SCRAPE_PAYLOAD', payload: { text, title, url } }, '*');
      return true;
    }
  }, () => {
    status.textContent = 'Sent scrape request to page';
    setTimeout(()=> status.textContent = '', 2000);
  });
});
