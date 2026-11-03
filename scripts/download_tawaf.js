import fs from 'fs';

async function download() {
  try {
    const url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Masjid_al-Haram%2C_Tawaf_20092012_1130PM_%288008466944%29.jpg/1920px-Masjid_al-Haram%2C_Tawaf_20092012_1130PM_%288008466944%29.jpg';
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync('public/images/haram-tawaf-night.jpg', buf);
    console.log('Success! Saved tawaf night bytes:', buf.length);
  } catch (err) {
    console.error('Error:', err);
  }
}

download();

