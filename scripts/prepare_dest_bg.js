import sharp from 'sharp';

async function upscale() {
  const input = 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/.user_uploaded/media_1793643902438_644b7304.jpg';
  
  // Upscale to 2560x1705 high resolution
  await sharp(input)
    .resize(2560, 1705, {
      kernel: sharp.kernel.lanczos3
    })
    .sharpen({ sigma: 1.0, m1: 1.0, m2: 2.0 })
    .jpeg({ quality: 95, progressive: true })
    .toFile('public/images/destinations-bg.jpg');

  console.log('Successfully generated public/images/destinations-bg.jpg');
}

upscale().catch(console.error);

