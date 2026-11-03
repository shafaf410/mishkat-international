async function search() {
  const queries = ['Saudi man', 'Arab man', 'Ghutra', 'Thawb', 'Arabian businessman'];
  for (const q of queries) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|dimensions&format=json`;
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const data = await res.json();
    const items = Object.values(data.query?.pages || {}).map(p => ({
      title: p.title,
      url: p.imageinfo?.[0]?.url
    }));
    console.log(`Query: ${q} -> found ${items.length} items`);
    items.forEach(i => console.log('  ', i.title, i.url));
  }
}

search();

