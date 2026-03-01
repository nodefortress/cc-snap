import { constants } from 'starknet';
import { assert, min, nonempty, number, string } from 'superstruct';

import type { Cip56Token, SnapState } from '../types/snapState';
import { CC_MAINNET } from '../utils/constants';
import type { IFilter } from './filter';
import {
  InstrumentAdminFilter as BaseInstrumentAdminFilter,
  IdFilter as BaseIdFilter,
} from './filter';
import { StateManager, StateManagerError } from './state-manager';

export type ITokenFilter = IFilter<Cip56Token>;

export class InstrumentAdminFilter
  extends BaseInstrumentAdminFilter<Cip56Token>
  implements ITokenFilter {}

export class IdFilter
  extends BaseIdFilter<Cip56Token>
  implements ITokenFilter {}

export class ChainIdFilter
  extends BaseIdFilter<Cip56Token>
  implements ITokenFilter {}

export class TokenStateManager extends StateManager<Cip56Token> {
  protected getCollection(state: SnapState): Cip56Token[] {
    return state.erc20Tokens;
  }

  updateEntity(dataInState: Cip56Token, data: Cip56Token): void {
    assert(data.name, nonempty(string()));
    assert(data.symbol, nonempty(string()));
    assert(data.decimals, min(number(), 0));

    dataInState.name = data.name;
    dataInState.symbol = data.symbol;
    dataInState.decimals = data.decimals;
  }

  #getCompositeKey(data: Cip56Token): string {
    const key1 = data.instrumentAdmin;
    const key2 = data.id;
    const key3 = data.chainId;
    return `${key1}&${key2}&${key3}`;
  }

  /**
   * Add default Cip56Token tokens by the given chain id.
   * If the Cip56Token object not exist, it will be added.
   * If the Cip56Token object exist, it will be updated.
   *
   * @param tokens - An array of the Cip56Token object.
   * @returns A Promise that resolves when the operation is complete.
   */
  async addDefaultTokens(tokens: Cip56Token[]): Promise<void> {
    try {
      await this.update(async (state: SnapState) => {
        // Build a map of the token address to Cip56Token object from the current state.
        const tokenMap = new Map<string, Cip56Token>();
        for (const token of state.erc20Tokens) {
          tokenMap.set(this.#getCompositeKey(token), token);
        }

        // Check if the Cip56Token object already exists in the state. True - update the Cip56Token object, False - insert the Cip56Token object.
        for (const token of tokens) {
          // Same comparison as aove.
          const data = tokenMap.get(this.#getCompositeKey(token));
          if (data === undefined) {
            state.erc20Tokens.push(token);
          } else {
            this.updateEntity(data, token);
          }
        }
      });
    } catch (error) {
      throw new StateManagerError(error.message);
    }
  }

  /**
   * Finds a Cip56Token based on the given chainId.
   *
   * @param param - The param object.
   * @param param.address - The contract address of the Cip56Token to search for.
   * @param param.chainId - The chainId of the Cip56Token to search for.
   * @param param.instrumentAdmin
   * @param param.id
   * @param [state] - The optional SnapState object.
   * @returns A Promise that resolves with the Cip56Token object if found, or null if not found.
   */
  async getToken(
    {
      instrumentAdmin,
      id,
      chainId,
    }: {
      instrumentAdmin: string;
      id: string;
      chainId: string;
    },
    state?: SnapState,
  ): Promise<Cip56Token | null> {
    const filters: ITokenFilter[] = [
      new InstrumentAdminFilter([instrumentAdmin]),
      new IdFilter([id]),
      new ChainIdFilter([chainId]),
    ];
    return await this.find(filters, state);
  }

  /**
   * Updates a Cip56Token object in the state with the given data.
   *
   * @param data - The updated Cip56Token object.
   * @returns A Promise that resolves when the update is complete.
   * @throws {StateManagerError} If there is an error updating the Cip56Token, such as:
   * If the Cip56Token to be updated does not exist in the state.
   */
  async updateToken(data: Cip56Token): Promise<void> {
    try {
      await this.update(async (state: SnapState) => {
        const dataInState = await this.getToken(
          {
            instrumentAdmin: data.instrumentAdmin,
            id: data.id,
            chainId: data.chainId,
          },
          state,
        );

        if (!dataInState) {
          throw new Error(`Token does not exist`);
        }
        this.updateEntity(dataInState, data);
      });
    } catch (error) {
      throw new StateManagerError(error.message);
    }
  }

  /**
   * Adds a new Cip56Token object to the state with the given data.
   *
   * @param data - The Cip56Token object to add.
   * @returns A Promise that resolves when the add is complete.
   * @throws {StateManagerError} If there is an error adding the Cip56Token object, such as:
   * If the Cip56Token object to be added already exists in the state.
   */
  async addToken(data: Cip56Token): Promise<void> {
    try {
      await this.update(async (state: SnapState) => {
        const dataInState = await this.getToken(
          {
            instrumentAdmin: data.instrumentAdmin,
            id: data.id,
            chainId: data.chainId,
          },
          state,
        );

        if (dataInState) {
          throw new Error(`Token already exist`);
        }
        state.erc20Tokens.push(data);
      });
    } catch (error) {
      throw new StateManagerError(error.message);
    }
  }

  /**
   * Finds the ETH Cip56Token object based on the given chainId.
   *
   * @param param - The param object.
   * @param param.chainId - The chain id to search for.
   * @param [state] - The optional SnapState object.
   * @returns A Promise that resolves with the Cip56Token object if found, or null if not found.
   */
  async getEthToken(
    {
      chainId,
    }: {
      chainId: string;
    },
    state?: SnapState,
  ): Promise<Cip56Token | null> {
    const address = this.#getEthAddress(chainId);
    if (!address) {
      return null;
    }
    return await this.getToken(
      {
        instrumentAdmin: address,
        chainId,
        id: 'Amulet',
      },
      state,
    );
  }

  #getEthAddress(chainId: string): string {
    switch (chainId) {
      case constants.StarknetChainId.SN_MAIN:
        return CC_MAINNET.instrumentAdmin;
      default:
        return '';
    }
  }

  /**
   * Upsert a Cip56Token object.
   *
   * @param token - The Cip56Token object to upsert.
   */
  async upsertToken(token: Cip56Token): Promise<void> {
    try {
      await this.update(async (state: SnapState) => {
        const dataInState = await this.getToken(
          {
            instrumentAdmin: token.instrumentAdmin,
            chainId: token.chainId,
            id: token.id,
          },
          state,
        );
        // eslint-disable-next-line no-negated-condition
        if (!dataInState) {
          state.erc20Tokens.push(token);
        } else {
          this.updateEntity(dataInState, token);
        }
      });
    } catch (error) {
      throw new StateManagerError(error.message);
    }
  }
}
