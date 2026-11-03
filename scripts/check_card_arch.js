import sharp from 'sharp';

async function checkCard() {
  const meta = await sharp('public/images/pillar-card-1.jpg').metadata();
  console.log('Size:', meta.width, meta.height);
}

checkCard();

