import sharp from 'sharp';

async function inspectArch() {
  // Let's create an SVG mask for an arch:
  // A rectangle of 1000 x 725, with an arch from x=0 to 1000, or let's find the arch border in pillar-card-1.jpg
  // Let's sample pixel values in the top-left corner (x=50, y=50), top-center (x=500, y=50), etc.
  const { data, info } = await sharp('public/images/pillar-card-1.jpg')
    .raw()
    .toBuffer({ resolveWithObject: true });

  function getPixel(x, y) {
    const idx = (y * info.width + x) * info.channels;
    return [data[idx], data[idx+1], data[idx+2]];
  }

  console.log('Top-left (20, 20):', getPixel(20, 20));
  console.log('Top-right (980, 20):', getPixel(980, 20));
  console.log('Top-center (500, 20):', getPixel(500, 20));
  console.log('Mid-center (500, 360):', getPixel(500, 360));
}

inspectArch();

