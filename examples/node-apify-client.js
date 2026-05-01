// Vinted Smart Scraper — Node.js example using the official Apify client.
//
// Setup:
//   npm install apify-client
//   export APIFY_TOKEN="<your-token>"
//   node examples/node-apify-client.js
//
// Output: prints the cheapest country and the median spread for "nike air max 90"
// across France, Spain, and Italy.

import { ApifyClient } from 'apify-client';

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

const input = {
  searchText: 'nike air max 90',
  countries: ['fr', 'es', 'it'],
  maxResults: 100,
  // Cross-country mode tags each item with bestBuyCountry / bestSellCountry / arbitrageSpread
  crossCountry: true,
  // Normalize all prices to EUR via ECB rate of the day
  currency: 'EUR',
};

console.log('Starting actor with input:', JSON.stringify(input, null, 2));

// run-sync-get-dataset-items: fire-and-forget, returns the full dataset when the actor finishes.
// For long jobs, prefer client.actor(...).start(input) and pollDatasetAsync.
const run = await client.actor('kazkn/vinted-smart-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

if (items.length === 0) {
  console.log('No items returned. Either no listings match or your token is rate-limited.');
  process.exit(1);
}

// Aggregate by best-buy country
const byBuy = new Map();
for (const item of items) {
  const c = item.bestBuyCountry || item.country;
  if (!byBuy.has(c)) byBuy.set(c, []);
  byBuy.get(c).push(item.priceEur);
}

console.log(`\nFound ${items.length} items across ${byBuy.size} countries\n`);
const sorted = [...byBuy.entries()]
  .map(([c, prices]) => ({
    country: c,
    median: prices.sort((a, b) => a - b)[Math.floor(prices.length / 2)],
    count: prices.length,
  }))
  .sort((a, b) => a.median - b.median);

console.table(sorted);

// Top spread
const spreads = items
  .filter((i) => i.arbitrageSpread != null)
  .sort((a, b) => b.arbitrageSpread - a.arbitrageSpread);

if (spreads.length) {
  const top = spreads[0];
  console.log('\nBiggest arbitrage spread:');
  console.log(`  Buy in ${top.bestBuyCountry} at €${top.priceEur} → sell in ${top.bestSellCountry} at €${top.bestSellPrice}`);
  console.log(`  Spread: ${(top.arbitrageSpread * 100).toFixed(1)}%`);
  console.log(`  Listing: ${top.permalink}`);
}
