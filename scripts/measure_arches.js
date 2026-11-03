import sharp from 'sharp';

async function measureArches() {
  const mockupPath = 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/.user_uploaded/media_1793639894096_635f8723.jpg';
  const img = sharp(mockupPath);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  const getP = (x, y) => {
    const idx = (y * info.width + x) * info.channels;
    return [data[idx], data[idx+1], data[idx+2]];
  };

  // Card 2 arch:
  // Center x is around 467. Top of arch is around y=490.
  // Left border of arch is where sky turns to background
  // Right border of arch is where sky turns to background
  console.log('Finding left and right borders of Card 2 arch at y=550:');
  for (let x = 330; x <= 610; x += 10) {
    const p = getP(x, 550);
    // Is it inside the bus image?
    console.log(`x=${x}: [${p[0]}, ${p[1]}, ${p[2]}]`);
  }
}

measureArches();

