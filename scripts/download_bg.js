import fs from 'fs';

async function download() {
  try {
    const url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kaaba%2C_Never_still.jpg/1920px-Kaaba%2C_Never_still.jpg';
    console.log('Fetching', url);
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    });
    console.log('Status:', res.status);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync('public/images/haram-night-bg.jpg', buf);
    console.log('Success! Saved bytes:', buf.length);
  } catch (err) {
    console.error('Error:', err);
  }
}

download();

