import sharp from 'sharp';

async function checkAll() {
  for (const name of ['pillar-card-1.jpg', 'pillar-card-2.jpg', 'pillar-card-3.jpg']) {
    const { data, info } = await sharp(`public/images/${name}`).raw().toBuffer({ resolveWithObject: true });
    const getP = (x, y) => {
      const idx = (y * info.width + x) * info.channels;
      return [data[idx], data[idx+1], data[idx+2]];
    };
    console.log(`=== ${name} (${info.width}x${info.height}) ===`);
    console.log('Top-left (30, 30):', getP(30, 30));
    console.log('Top-right (w-30, 30):', getP(info.width - 30, 30));
    console.log('Center (w/2, h/2):', getP(Math.floor(info.width/2), Math.floor(info.height/2)));
  }
}

checkAll();

