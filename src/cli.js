#!/usr/bin/env node

import { getGasPrice, CHAINS } from './index.js';

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`gas-price: real-time gas price tracker

Usage:
  gas-price [chain]

Chains:
  ethereum, polygon, arbitrum, optimism, all (default)

Examples:
  gas-price ethereum
  gas-price all
`);
  process.exit(0);
}

const chain = args[0] || 'all';

if (chain === 'all') {
  for (const c of Object.keys(CHAINS)) {
    const price = await getGasPrice(c);
    console.log(`${c}: ${price.standard} gwei (fast: ${price.fast} gwei)`);
  }
} else if (CHAINS[chain]) {
  const price = await getGasPrice(chain);
  console.log(`${chain}: ${price.standard} gwei (fast: ${price.fast} gwei)`);
} else {
  console.error(`Unknown chain: ${chain}`);
  process.exit(1);
}
