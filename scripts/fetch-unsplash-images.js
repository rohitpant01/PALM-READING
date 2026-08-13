const fs = require('fs');
const path = require('path');
const https = require('https');

const API_KEY = '3Kzju1WPQLO4PCQ3d2ArBZgOiRt_npJ4TUh0-vvrcWE';

const crystals = [
  { name: 'Black Lava', query: 'black lava stone texture' },
  { name: 'Aqua Jasper', query: 'aqua blue crystal stone' },
  { name: 'Tiger Eye', query: 'tiger eye crystal stone' },
  { name: 'Sodalite', query: 'blue sodalite crystal' },
  { name: 'Howlite', query: 'white howlite crystal stone' },
  { name: 'Rhodite', query: 'pink rhodonite crystal' },
  { name: 'Grey Jasper', query: 'grey stone crystal' },
  { name: 'Grey Obsidian', query: 'black obsidian stone' },
  { name: 'Pyrite', query: 'pyrite fool gold crystal' },
  { name: 'Amethyst', query: 'amethyst purple crystal' },
  { name: 'Jasper', query: 'red jasper crystal stone' },
  { name: 'Strawberry Rose Quartz', query: 'pink rose quartz crystal' }
];

const tarotServices = [
  { name: 'Tarot Reading', query: 'tarot cards reading aesthetic' },
  { name: 'Astrology', query: 'astrology zodiac chart aesthetic' },
  { name: 'Energy Healing', query: 'reiki energy healing hands' },
  { name: 'Akashic', query: 'ancient mystical book library' },
  { name: 'Numerology', query: 'numerology numbers mystical' }
];

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(filepath))
           .on('error', reject)
           .once('close', () => resolve(filepath));
      } else {
        res.resume();
        reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
      }
    });
  });
};

async function fetchAndSave(items, folder) {
  const dir = path.join(process.cwd(), 'public', 'images', folder);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  for (const item of items) {
    const filename = item.name.toLowerCase().replace(/\s+/g, '-') + '.jpg';
    const filepath = path.join(dir, filename);
    
    // Skip if already downloaded
    if (fs.existsSync(filepath)) {
      console.log(`[SKIP] ${filename} already exists.`);
      continue;
    }

    try {
      console.log(`Fetching image for: ${item.name} (${item.query})...`);
      const response = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(item.query)}&client_id=${API_KEY}&orientation=squarish&per_page=1`);
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const imageUrl = data.results[0].urls.regular;
        await downloadImage(imageUrl, filepath);
        console.log(`[SUCCESS] Saved ${filename}`);
      } else {
        console.log(`[NOT FOUND] No image found for ${item.name}`);
      }
      
      // Rate limiting precaution (50 requests per hour for unsplash free tier)
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (err) {
      console.error(`[ERROR] Failed to fetch image for ${item.name}:`, err.message);
    }
  }
}

async function run() {
  console.log("Starting Unsplash fetch script...");
  await fetchAndSave(crystals, 'crystals');
  await fetchAndSave(tarotServices, 'services');
  console.log("Finished fetching all images!");
}

run();
