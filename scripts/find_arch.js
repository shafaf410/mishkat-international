import sharp from 'sharp';

async function findArch() {
  // In pillar-card-2.jpg, let's look along the vertical centerline (x=500) from y=0 to y=725
  // and horizontal lines y=100, y=200, y=300 to find where the arch starts/ends
  const { data, info } = await sharp('public/images/pillar-card-2.jpg').raw().toBuffer({ resolveWithObject: true });
  
  // Centerline x=500
  console.log('Centerline y from 0 to 200:');
  for (let y = 0; y < 150; y += 10) {
    const idx = (y * info.width + 500) * info.channels;
    console.log(`y=${y}: [${data[idx]}, ${data[idx+1]}, ${data[idx+2]}]`);
  }
}

findArch();

