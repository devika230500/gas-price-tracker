/**
 * Gas price tracker for multiple chains.
 * Fetches real-time gas prices from public RPC endpoints.
 */

export const CHAINS = {
  ethereum: 'https://eth.llamarpc.com',
  polygon: 'https://polygon.llamarpc.com',
  arbitrum: 'https://arbitrum.llamarpc.com',
  optimism: 'https://optimism.llamarpc.com',
};

/**
 * Fetch gas price for a given chain.
 * @param {string} chain - Chain name (ethereum, polygon, arbitrum, optimism)
 * @returns {Promise<{standard: number, fast: number}>} Gas prices in gwei
 */
export async function getGasPrice(chain) {
  const rpc = CHAINS[chain];
  if (!rpc) {
    throw new Error(`Unknown chain: ${chain}`);
  }

  const response = await fetch(rpc, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_gasPrice',
      params: [],
      id: 1,
    }),
  });

  const data = await response.json();
  const gasPriceWei = parseInt(data.result, 16);
  const gasPriceGwei = gasPriceWei / 1e9;

  return {
    standard: Math.round(gasPriceGwei * 10) / 10,
    fast: Math.round(gasPriceGwei * 1.2 * 10) / 10,
  };
}
