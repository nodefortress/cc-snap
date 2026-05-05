import { getStateData, setStateData } from '../utils';
import { logger } from '../utils/logger';
import {
  AUDITED_METHODS,
  beginCip103Observation,
  observeCip103Failure,
  observeCip103Success,
} from './observability';

jest.mock('../utils');
jest.mock('../utils/logger');

const mockedGetStateData = getStateData as jest.MockedFunction<
  typeof getStateData
>;
const mockedSetStateData = setStateData as jest.MockedFunction<
  typeof setStateData
>;
const mockedLogger = logger as jest.Mocked<typeof logger>;

/**
 * Creates a minimal snap state for observability tests.
 *
 * @returns The mock snap state.
 */
function createState() {
  return {
    accContracts: [],
    erc20Tokens: [],
    networks: [],
    transactions: [],
    cip103: {
      sessions: {},
      audit: {
        entries: [],
      },
    },
  } as any;
}

describe('cip103 observability', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    mockedGetStateData.mockResolvedValue(createState());
  });

  it('creates a request observation with a stable shape and logs the start', () => {
    const observation = beginCip103Observation(
      'https://example.com',
      'cip103_connect',
    );

    expect(observation).toMatchObject({
      origin: 'https://example.com',
      method: 'cip103_connect',
      requestId: expect.any(String),
      timestamp: expect.any(String),
    });
    expect(typeof observation.startedAt).toBe('number');
    expect(mockedLogger.info).toHaveBeenCalledWith(
      expect.stringContaining('request.started'),
    );
  });

  it('records structured success logs and audit entries for audited methods', async () => {
    const observation = beginCip103Observation(
      'https://example.com',
      'cip103_signMessage',
    );

    const result = await observeCip103Success(observation);

    expect(result).toStrictEqual({
      requestId: observation.requestId,
      durationMs: expect.any(Number),
    });
    expect(mockedLogger.info).toHaveBeenCalledWith(
      expect.stringContaining('request.succeeded'),
    );
    expect(mockedSetStateData).toHaveBeenCalledWith(
      expect.objectContaining({
        cip103: expect.objectContaining({
          audit: expect.objectContaining({
            entries: expect.arrayContaining([
              expect.objectContaining({
                id: observation.requestId,
                origin: 'https://example.com',
                method: 'cip103_signMessage',
                status: 'approved',
                metadata: expect.objectContaining({
                  requestId: observation.requestId,
                  durationMs: expect.any(Number),
                }),
              }),
            ]),
          }),
        }),
      }),
    );
  });

  it('records structured failure logs and audit entries for audited methods', async () => {
    const observation = beginCip103Observation(
      'https://example.com',
      'cip103_disconnect',
    );

    const result = await observeCip103Failure(observation, {
      code: 4100,
      message: 'Unauthorized CIP-0103 request',
    });

    expect(result).toStrictEqual({
      requestId: observation.requestId,
      durationMs: expect.any(Number),
      errorCode: 4100,
      errorMessage: 'Unauthorized CIP-0103 request',
    });
    expect(mockedLogger.warn).toHaveBeenCalledWith(
      expect.stringContaining('request.failed'),
    );
    expect(mockedSetStateData).toHaveBeenCalledWith(
      expect.objectContaining({
        cip103: expect.objectContaining({
          audit: expect.objectContaining({
            entries: expect.arrayContaining([
              expect.objectContaining({
                id: observation.requestId,
                origin: 'https://example.com',
                method: 'cip103_disconnect',
                status: 'rejected',
                metadata: expect.objectContaining({
                  requestId: observation.requestId,
                  durationMs: expect.any(Number),
                  errorCode: 4100,
                }),
              }),
            ]),
          }),
        }),
      }),
    );
  });

  it('does not persist audit entries for discovery-only methods', async () => {
    const observation = beginCip103Observation(
      'https://example.com',
      'cip103_discover',
    );

    await observeCip103Success(observation);

    expect(mockedSetStateData).not.toHaveBeenCalled();
  });

  it('limits auditing to sensitive CIP-0103 methods', () => {
    expect(AUDITED_METHODS).toStrictEqual([
      'cip103_connect',
      'cip103_getSession',
      'cip103_disconnect',
      'cip103_requestAccounts',
      'cip103_signMessage',
      'cip103_signTransaction',
      'cip103_submitTransaction',
      'cip103_proposeTransaction',
    ]);
    expect(AUDITED_METHODS).not.toContain('cip103_discover');
    expect(AUDITED_METHODS).not.toContain('cip103_getVersion');
  });
});
