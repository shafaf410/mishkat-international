import sharp from 'sharp';

async function findHorizontal() {
  const { data, info } = await sharp('public/images/pillar-card-2.jpg').raw().toBuffer({ resolveWithObject: true });
  // Horizontal line y=500
  console.log('Horizontal y=500:');
  for (let x = 0; x < info.width; x += 50) {
    const idx = (500 * info.width + x) * info.channels;
    console.log(`x=${x}: [${data[idx]}, ${data[idx+1]}, ${data[idx+2]}]`);
  }
}

findHorizontal();

