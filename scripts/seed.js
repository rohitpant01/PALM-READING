const postgres = require('postgres');
const fs = require('fs');
const path = require('path');

const connectionString = "postgresql://postgres:Rohitpant1%40@db.lvgrobvugubshvtqxllg.supabase.co:5432/postgres";

const sql = postgres(connectionString, {
  max: 1,
});

async function main() {
  try {
    const seedPath = path.join(__dirname, '..', 'supabase', 'seed.sql');
    const seedContent = fs.readFileSync(seedPath, 'utf8');
    
    console.log('Running seed.sql...');
    // postgres.js doesn't natively split large SQL strings with multiple statements perfectly in all cases,
    // but simple execution with unsafe allows executing raw SQL blocks.
    await sql.unsafe(seedContent);
    console.log('Seed executed successfully.');
  } catch (err) {
    console.error('Error executing seed:', err);
  } finally {
    await sql.end();
  }
}

main();
