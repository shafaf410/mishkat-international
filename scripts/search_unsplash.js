async function searchUnsplash() {
  // Let's test Unsplash search API or scrape
  const query = 'Saudi businessman portrait';
  const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=10`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  if (!res.ok) {
    console.log('Unsplash status:', res.status);
    return;
  }
  const data = await res.json();
  const results = (data.results || []).map(r => ({
    id: r.id,
    desc: r.description || r.alt_description,
    url: r.urls?.regular
  }));
  console.log(JSON.stringify(results, null, 2));
}

searchUnsplash();

