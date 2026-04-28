import { CIP103_PROTOCOL_VERSION } from '../constants';
import type { Cip103GetVersionResult, Cip103Handler } from '../types';

export const getVersionHandler: Cip103Handler = async () => {
  const result: Cip103GetVersionResult = {
    version: CIP103_PROTOCOL_VERSION,
  };

  return result;
};
