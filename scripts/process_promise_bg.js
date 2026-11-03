import sharp from 'sharp';

async function processImage() {
  // Kaaba Never Still at night is 1920x1440
  // Center-crop to 1920x850 focusing on Kaaba
  await sharp('public/images/haram-night-bg.jpg')
    .extract({ left: 0, top: 220, width: 1920, height: 900 })
    .modulate({
      brightness: 0.85,
      saturation: 1.05
    })
    .jpeg({ quality: 92, progressive: true })
    .toFile('public/images/brand-promise-bg.jpg');

  console.log('Created brand-promise-bg.jpg');
}

processImage();

