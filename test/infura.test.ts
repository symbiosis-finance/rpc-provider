import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { InfuraRpcProvider } from '../src/index.ts'

describe('InfuraRpcProvider', () => {
    const apiKey = 'test-api-key'

    it('should return correct URL for known chains', () => {
        const provider = new InfuraRpcProvider(apiKey)

        assert.equal(provider.urlForChain(1), 'https://mainnet.infura.io/v3/test-api-key')
        assert.equal(provider.urlForChain(56), 'https://bsc-mainnet.infura.io/v3/test-api-key')
        assert.equal(provider.urlForChain(42161), 'https://arbitrum-mainnet.infura.io/v3/test-api-key')
        assert.equal(provider.urlForChain(43114), 'https://avalanche-mainnet.infura.io/v3/test-api-key')
        assert.equal(provider.urlForChain(137), 'https://polygon-mainnet.infura.io/v3/test-api-key')
    })

    it('should throw for unsupported chains', () => {
        const provider = new InfuraRpcProvider(apiKey)

        assert.throws(() => provider.urlForChain(99999), {
            message: 'infura does not support chain 99999',
        })
    })
})
