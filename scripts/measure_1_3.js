import sharp from 'sharp';

async function measureCard1And3() {
  const mockupPath = 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/.user_uploaded/media_1793639894096_635f8723.jpg';
  const img = sharp(mockupPath);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  const getP = (x, y) => {
    const idx = (y * info.width + x) * info.channels;
    return [data[idx], data[idx+1], data[idx+2]];
  };

  // Card 1 arch width at y=550:
  console.log('Card 1 scan at y=550:');
  for (let x = 40; x <= 320; x += 10) {
    const p = getP(x, 550);
    console.log(`x=${x}: [${p[0]}, ${p[1]}, ${p[2]}]`);
  }

  // Card 3 arch width at y=550:
  console.log('Card 3 scan at y=550:');
  for (let x = 620; x <= 900; x += 10) {
    const p = getP(x, 550);
    console.log(`x=${x}: [${p[0]}, ${p[1]}, ${p[2]}]`);
  }
}

measureCard1And3();

