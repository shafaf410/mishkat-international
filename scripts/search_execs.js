async function search() {
  const query = 'Saudi businessman OR Arab professional executive';
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|dimensions&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const data = await res.json();
  const items = Object.values(data.query?.pages || {}).map(p => ({
    title: p.title,
    width: p.imageinfo?.[0]?.width,
    height: p.imageinfo?.[0]?.height,
    url: p.imageinfo?.[0]?.url
  }));
  console.log(JSON.stringify(items, null, 2));
}

search();

