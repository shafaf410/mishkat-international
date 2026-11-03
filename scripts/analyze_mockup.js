import sharp from 'sharp';

async function analyzeMockup() {
  const mockupPath = 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/.user_uploaded/media_1793639894096_635f8723.jpg';
  const { data, info } = await sharp(mockupPath).raw().toBuffer({ resolveWithObject: true });
  console.log('Mockup dims:', info.width, info.height);

  // In the mockup:
  // Let's examine the 3 cards in the mockup:
  // Card 1: x around 45 to 325, y around 490 to 700
  // Card 2: x around 330 to 610, y around 490 to 700
  // Card 3: x around 615 to 895, y around 490 to 700
  console.log('Mockup loaded successfully');
}

analyzeMockup();

