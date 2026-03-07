import type { Erc20Token } from '../types/snapState';
import {
  CC_MAINNET,
  CANTON_CHAIN_ID,
} from '../utils/constants';
import { mockState } from './__tests__/helper';
import { StateManagerError } from './state-manager';
import { TokenStateManager, ChainIdFilter } from './token-state-manager';

describe('TokenStateManager', () => {
  describe('getToken', () => {
    it('returns the token', async () => {
      const chainId = CANTON_CHAIN_ID;
      await mockState({
        tokens: [CC_MAINNET, CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.getToken({
        chainId,
        address: CC_MAINNET.address,
      });

      expect(result).toStrictEqual(CC_MAINNET);
    });

    it('finds the token by symbol', async () => {
      const chainId = CANTON_CHAIN_ID;
      await mockState({
        tokens: [CC_MAINNET, CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.getToken({
        chainId,
        address: CC_MAINNET.address,
      });

      expect(result).toStrictEqual(CC_MAINNET);
    });

    it('returns null if the token can not be found', async () => {
      const chainId = CANTON_CHAIN_ID;
      await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.getToken({
        chainId,
        address: CC_MAINNET.address,
      });

      expect(result).toBeNull();
    });
  });

  describe('addDefaultTokens', () => {
    it("adds tokens if the given tokens don't exist", async () => {
      const { state } = await mockState({
        tokens: [],
      });

      const stateManager = new TokenStateManager();
      await stateManager.addDefaultTokens([
        CC_MAINNET,
        CC_MAINNET,
      ]);

      expect(state.erc20Tokens).toStrictEqual([
        CC_MAINNET,
        CC_MAINNET,
      ]);
    });

    it('updates the tokens if the given tokens found', async () => {
      const { state } = await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      await stateManager.addDefaultTokens([
        {
          ...CC_MAINNET,
          name: 'Updated Token',
        },
        CC_MAINNET,
      ]);

      expect(state.erc20Tokens[0]).toStrictEqual({
        ...CC_MAINNET,
        name: 'Updated Token',
      });
      expect(state.erc20Tokens[1]).toStrictEqual(CC_MAINNET);
    });

    it('throws a `StateManagerError` if an error was thrown', async () => {
      const { getDataSpy } = await mockState({
        tokens: [CC_MAINNET],
      });
      getDataSpy.mockRejectedValue(new Error('Error'));

      const stateManager = new TokenStateManager();

      await expect(
        stateManager.addDefaultTokens([
          {
            ...CC_MAINNET,
            name: 'Updated Token',
          },
          CC_MAINNET,
        ]),
      ).rejects.toThrow(StateManagerError);
    });
  });

  describe('list', () => {
    it('returns the list of token by chainId', async () => {
      const chainId = CANTON_CHAIN_ID;
      await mockState({
        tokens: [CC_MAINNET, CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.list([new ChainIdFilter([chainId])]);

      expect(result).toStrictEqual([CC_MAINNET]);
    });

    it('returns empty array if a token with the given chainId cannot be found', async () => {
      const chainId = CANTON_CHAIN_ID;
      await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.list([new ChainIdFilter([chainId])]);

      expect(result).toStrictEqual([]);
    });
  });

  describe('updateToken', () => {
    it('updates the token', async () => {
      const { state } = await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const updatedEntity = {
        ...CC_MAINNET,
        name: 'Updated Token',
      };
      await stateManager.updateToken(updatedEntity);

      expect(state.erc20Tokens[0]).toStrictEqual(updatedEntity);
    });

    it('throws `Token does not exist` error if the update entity can not be found', async () => {
      await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const updatedEntity = {
        ...CC_MAINNET,
        name: 'Updated Token',
      };

      await expect(stateManager.updateToken(updatedEntity)).rejects.toThrow(
        'Token does not exist',
      );
    });
  });

  describe('getEthToken', () => {
    it.each([
      {
        chainId: CANTON_CHAIN_ID,
        token: CC_MAINNET,
      },
      {
        chainId: CANTON_CHAIN_ID,
        token: CC_MAINNET,
      },
    ])(
      'returns the ETH token if the chain id is $chainId',
      async ({ chainId, token }: { chainId: string; token: Erc20Token }) => {
        await mockState({
          tokens: [token],
        });

        const stateManager = new TokenStateManager();
        const result = await stateManager.getEthToken({
          chainId,
        });

        expect(result).toStrictEqual(token);
      },
    );

    it('returns null if the ETH token is null or undefined', async () => {
      await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.getEthToken({
        chainId: CANTON_CHAIN_ID,
      });

      expect(result).toBeNull();
    });

    it('returns null if the chain id is not supported', async () => {
      await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.getEthToken({
        chainId: 'invalid-chain-id',
      });

      expect(result).toBeNull();
    });
  });

  describe('getStrkToken', () => {
    it.each([
      {
        chainId: CANTON_CHAIN_ID,
        token: CC_MAINNET,
      },
      {
        chainId: CANTON_CHAIN_ID,
        token: CC_MAINNET,
      },
    ])(
      'return the STRK token if the chain id is $chainId',
      async ({ chainId, token }: { chainId: string; token: Erc20Token }) => {
        await mockState({
          tokens: [token],
        });

        const stateManager = new TokenStateManager();
        const result = await stateManager.getStrkToken({
          chainId,
        });

        expect(result).toStrictEqual(token);
      },
    );

    it('returns null if the STRK token is null or undefined', async () => {
      await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.getStrkToken({
        chainId: CANTON_CHAIN_ID,
      });

      expect(result).toBeNull();
    });

    it('returns null if the chain id is not supported', async () => {
      await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      const result = await stateManager.getStrkToken({
        chainId: 'invalid-chain-id',
      });

      expect(result).toBeNull();
    });
  });

  describe('addToken', () => {
    it('adds the token', async () => {
      const { state } = await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      await stateManager.addToken(CC_MAINNET);

      expect(state.erc20Tokens[1]).toStrictEqual(CC_MAINNET);
    });

    it('throws a `Token already exist` error if the token is exist', async () => {
      const { setDataSpy } = await mockState({
        tokens: [CC_MAINNET],
      });
      setDataSpy.mockRejectedValue(new Error('Error'));

      const stateManager = new TokenStateManager();

      await expect(stateManager.addToken(CC_MAINNET)).rejects.toThrow(
        StateManagerError,
      );
    });
  });

  describe('upsertToken', () => {
    const createTokenToUpsert = () => {
      return {
        address: '0x123455',
        symbol: 'TO',
        name: 'Token',
        decimals: 18,
        chainId: CANTON_CHAIN_ID,
      };
    };
    it('adds the token to state if it does not exist', async () => {
      const token = createTokenToUpsert();
      const { state } = await mockState({
        tokens: [CC_MAINNET],
      });

      const stateManager = new TokenStateManager();
      await stateManager.upsertToken(token);

      expect(state.erc20Tokens[1]).toStrictEqual(token);
    });

    it('updates the token in state if it exists', async () => {
      const token = createTokenToUpsert();
      const { state } = await mockState({
        tokens: [CC_MAINNET, token],
      });

      const updatedEntity = {
        ...token,
        name: 'Updated Token',
      };

      const stateManager = new TokenStateManager();
      await stateManager.upsertToken(updatedEntity);

      expect(state.erc20Tokens[1]).toStrictEqual(updatedEntity);
    });
  });
});
