import sharp from 'sharp';

async function copyLeaders() {
  const images = [
    {
      src: 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/leader_operations_1793644928205.jpg',
      dest: 'public/images/leader-operations.jpg'
    },
    {
      src: 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/leader_fleet_1793644948963.jpg',
      dest: 'public/images/leader-fleet.jpg'
    },
    {
      src: 'C:/Users/shaff/.gemini/antigravity/brain/5b30e87c-d17f-42f2-8e6f-098a5dc97717/leader_accounts_1793644968600.jpg',
      dest: 'public/images/leader-accounts.jpg'
    }
  ];

  for (const img of images) {
    await sharp(img.src)
      .resize(1200, 900, { fit: 'cover' })
      .jpeg({ quality: 95, progressive: true })
      .toFile(img.dest);
    console.log(`Saved ${img.dest}`);
  }
}

copyLeaders().catch(console.error);

