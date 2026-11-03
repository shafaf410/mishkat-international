import sharp from 'sharp';

async function generateCleanArches() {
  const mockupPath = 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/.user_uploaded/media_1793639894096_635f8723.jpg';

  // Card 1: x: 73 to 295, y: 505 to 700 (width = 222, height = 195)
  // Card 2: x: 359 to 581, y: 490 to 700 (width = 222, height = 210)
  // Card 3: x: 644 to 866, y: 505 to 700 (width = 222, height = 195)

  const cards = [
    {
      num: 1,
      rect: { left: 73, top: 505, width: 222, height: 195 },
      targetWidth: 800,
      targetHeight: 700,
    },
    {
      num: 2,
      rect: { left: 359, top: 490, width: 222, height: 210 },
      targetWidth: 800,
      targetHeight: 750,
    },
    {
      num: 3,
      rect: { left: 644, top: 505, width: 222, height: 195 },
      targetWidth: 800,
      targetHeight: 700,
    },
  ];

  for (const card of cards) {
    // 1. Extract the rectangle covering strictly the arch
    const extracted = sharp(mockupPath)
      .extract(card.rect)
      .resize(card.targetWidth, card.targetHeight, { kernel: sharp.kernel.lanczos3 });

    // 2. Create an SVG alpha mask with a rounded-t-full arch
    // The arch is a semicircle at the top with radius = targetWidth / 2
    // and vertical straight sides down to the bottom
    const r = card.targetWidth / 2;
    const maskSvg = Buffer.from(`
      <svg width="${card.targetWidth}" height="${card.targetHeight}" viewBox="0 0 ${card.targetWidth} ${card.targetHeight}">
        <path d="
          M 0 ${r}
          A ${r} ${r} 0 0 1 ${card.targetWidth} ${r}
          L ${card.targetWidth} ${card.targetHeight}
          L 0 ${card.targetHeight}
          Z
        " fill="white" />
      </svg>
    `);

    // 3. Composite with alpha mask
    const pngBuffer = await extracted.png().toBuffer();
    
    await sharp(pngBuffer)
      .composite([{
        input: maskSvg,
        blend: 'dest-in'
      }])
      .png({ quality: 100, compressionLevel: 9 })
      .toFile(`public/images/pillar-card-${card.num}.png`);

    // Also overwrite jpg for backward compatibility
    // For JPG, composite onto white (card 1, 3) or navy (card 2)
    const bgColor = card.num === 2 ? '#122744' : '#FFFFFF';
    const bgSvg = Buffer.from(`
      <svg width="${card.targetWidth}" height="${card.targetHeight}">
        <rect width="100%" height="100%" fill="${bgColor}" />
      </svg>
    `);

    await sharp(bgSvg)
      .composite([{
        input: await sharp(`public/images/pillar-card-${card.num}.png`).toBuffer(),
        blend: 'over'
      }])
      .jpeg({ quality: 98 })
      .toFile(`public/images/pillar-card-${card.num}.jpg`);

    console.log(`Successfully generated pillar-card-${card.num}.png & jpg with clean background!`);
  }
}

generateCleanArches().catch(console.error);

