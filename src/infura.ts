import type { ChainID, RpcProvider } from './types.ts'

const INFURA_NETWORKS = new Map<ChainID, string>([
    [1, 'mainnet'],
    [11155111, 'sepolia'],
    [17000, 'holesky'],
    [56, 'bsc-mainnet'],
    [97, 'bsc-testnet'],
    [10, 'optimism-mainnet'],
    [11155420, 'optimism-sepolia'],
    [137, 'polygon-mainnet'],
    [80002, 'polygon-amoy'],
    [42161, 'arbitrum-mainnet'],
    [421614, 'arbitrum-sepolia'],
    [43114, 'avalanche-mainnet'],
    [43113, 'avalanche-fuji'],
    [8453, 'base-mainnet'],
    [84532, 'base-sepolia'],
    [59144, 'linea-mainnet'],
    [59141, 'linea-sepolia'],
    [81457, 'blast-mainnet'],
    [168587773, 'blast-sepolia'],
    [42220, 'celo-mainnet'],
    [44787, 'celo-alfajores'],
    [324, 'zksync-mainnet'],
    [300, 'zksync-sepolia'],
    [1101, 'polygon-zkevm-mainnet'],
    [2442, 'polygon-zkevm-cardona'],
    [534352, 'scroll-mainnet'],
    [534351, 'scroll-sepolia'],
    [5000, 'mantle-mainnet'],
    [5003, 'mantle-sepolia'],
    [480, 'worldchain-mainnet'],
    [4801, 'worldchain-sepolia'],
    [130, 'unichain-mainnet'],
    [1301, 'unichain-sepolia'],
    [57073, 'ink-mainnet'],
    [763373, 'ink-sepolia'],
    [30, 'rootstock-mainnet'],
    [31, 'rootstock-testnet'],
])

export class InfuraRpcProvider implements RpcProvider {
    constructor(private apiKey: string) {}

    urlForChain(chainId: ChainID): string {
        const network = INFURA_NETWORKS.get(chainId)
        if (!network) throw new Error(`infura does not support chain ${chainId}`)
        return `https://${network}.infura.io/v3/${this.apiKey}`
    }
}
