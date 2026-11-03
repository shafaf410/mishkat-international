import sharp from 'sharp';

async function scanCards() {
  const mockupPath = 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/.user_uploaded/media_1793639894096_635f8723.jpg';
  const img = sharp(mockupPath);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  const getP = (x, y) => {
    const idx = (y * info.width + x) * info.channels;
    return [data[idx], data[idx+1], data[idx+2]];
  };

  // Card 2 (Navy card in center):
  // Let's find top-left of Card 2. In mockup, Card 2 is around x: 330, y: 480
  console.log('Scanning Card 2 around x=470 (center of Card 2):');
  for (let y = 470; y < 530; y += 5) {
    console.log(`y=${y}:`, getP(470, y));
  }
}

scanCards();

