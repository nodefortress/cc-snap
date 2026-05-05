import {
  CIP103_PROTOCOL,
  CIP103_PROTOCOL_VERSION,
  CIP103_SUPPORTED_METHODS,
  CIP103_SUPPORTED_SCOPES,
} from '../constants';
import type { Cip103DiscoverResult, Cip103Handler } from '../types';

export const discoverHandler: Cip103Handler = async () => {
  const result: Cip103DiscoverResult = {
    protocol: CIP103_PROTOCOL,
    version: CIP103_PROTOCOL_VERSION,
    methods: [...CIP103_SUPPORTED_METHODS],
    scopes: [...CIP103_SUPPORTED_SCOPES],
  };

  return result;
};
