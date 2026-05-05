export type StarkScanTransaction = Record<string, unknown>;

/* eslint-disable @typescript-eslint/naming-convention */
export type StarkScanTransactionsResponse = {
  data?: StarkScanTransaction[];
  next_url?: string | null;
};
/* eslint-enable @typescript-eslint/naming-convention */
