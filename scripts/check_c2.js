import sharp from 'sharp';

async function checkCard2Corners() {
  const mockupPath = 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/.user_uploaded/media_1793639894096_635f8723.jpg';
  const img = sharp(mockupPath);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  const getP = (x, y) => {
    const idx = (y * info.width + x) * info.channels;
    return [data[idx], data[idx+1], data[idx+2]];
  };

  console.log('Card 2 top-left corner x=350, y=500:', getP(350, 500));
  console.log('Card 2 top-right corner x=590, y=500:', getP(590, 500));
  console.log('Card 2 left edge x=330, y=550:', getP(330, 550));
  console.log('Card 2 right edge x=605, y=550:', getP(605, 550));
}

checkCard2Corners();

