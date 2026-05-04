import type { Json } from '@metamask/snaps-sdk';

import {
  CIP103_PROTOCOL,
  CIP103_SUPPORTED_METHODS,
  CIP103_SUPPORTED_SCOPES,
} from './constants';
import type { Cip103Method } from './types';

type JsonSchemaType =
  | 'string'
  | 'number'
  | 'integer'
  | 'boolean'
  | 'null'
  | 'object'
  | 'array';

export type JsonSchema = {
  $schema?: string;
  $id?: string;
  title?: string;
  description?: string;
  type?: JsonSchemaType | JsonSchemaType[];
  const?: Json;
  enum?: Json[];
  properties?: Record<string, JsonSchema>;
  required?: string[];
  additionalProperties?: boolean | JsonSchema;
  items?: JsonSchema;
  anyOf?: JsonSchema[];
  oneOf?: JsonSchema[];
  allOf?: JsonSchema[];
  minItems?: number;
  uniqueItems?: boolean;
};

export type Cip103MethodSchema = {
  params: JsonSchema;
  result: JsonSchema;
};

export type Cip103SchemaRegistry = Record<Cip103Method, Cip103MethodSchema>;

export const CIP103_JSON_SCHEMA_DRAFT =
  'https://json-schema.org/draft/2020-12/schema';

const jsonValueSchema: JsonSchema = {
  description: 'Any JSON value.',
  anyOf: [
    { type: 'string' },
    { type: 'number' },
    { type: 'boolean' },
    { type: 'null' },
    { type: 'array' },
    { type: 'object' },
  ],
};

const scopeSchema: JsonSchema = {
  type: 'string',
  enum: [...CIP103_SUPPORTED_SCOPES],
};

const scopesArraySchema: JsonSchema = {
  type: 'array',
  items: scopeSchema,
  uniqueItems: true,
};

const networkRefSchema: JsonSchema = {
  type: 'object',
  properties: {
    networkId: { type: 'string' },
    ledgerApi: { type: 'string' },
  },
  required: ['networkId'],
  additionalProperties: false,
};

const accountSchema: JsonSchema = {
  type: 'object',
  properties: {
    primary: { type: 'boolean' },
    partyId: { type: 'string' },
    status: {
      type: 'string',
      enum: ['initialized', 'allocated', 'removed'],
    },
    hint: { type: 'string' },
    publicKey: { type: 'string' },
    namespace: { type: 'string' },
    networkId: { type: 'string' },
    signingProviderId: { type: 'string' },
  },
  required: [
    'primary',
    'partyId',
    'status',
    'hint',
    'publicKey',
    'namespace',
    'networkId',
    'signingProviderId',
  ],
  additionalProperties: false,
};

const sessionSchema: JsonSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    origin: { type: 'string' },
    version: { type: 'integer' },
    createdAt: { type: 'string' },
    updatedAt: { type: 'string' },
    networkChainId: { type: 'string' },
    accountAddresses: {
      type: 'array',
      items: { type: 'string' },
    },
    scopes: scopesArraySchema,
    status: {
      type: 'string',
      enum: ['pending', 'connected', 'disconnected'],
    },
  },
  required: [
    'id',
    'origin',
    'version',
    'createdAt',
    'updatedAt',
    'accountAddresses',
    'scopes',
    'status',
  ],
  additionalProperties: false,
};

const connectResultSchema: JsonSchema = {
  type: 'object',
  properties: {
    isConnected: { type: 'boolean' },
    reason: { type: 'string' },
    isNetworkConnected: { type: 'boolean' },
    networkReason: { type: 'string' },
    userUrl: { type: 'string' },
  },
  required: ['isConnected', 'isNetworkConnected'],
  additionalProperties: false,
};

const emptyObjectSchema: JsonSchema = {
  type: 'object',
  properties: {},
  additionalProperties: false,
};

const connectLikeParamsSchema: JsonSchema = {
  type: 'object',
  properties: {
    scopes: scopesArraySchema,
    networkChainId: { type: 'string' },
  },
  additionalProperties: false,
};

const accountAddressSchema: JsonSchema = {
  type: 'string',
};

const transactionObjectSchema: JsonSchema = {
  type: 'object',
  additionalProperties: jsonValueSchema,
};

/* eslint-disable @typescript-eslint/naming-convention */
export const cip103SchemaRegistry: Cip103SchemaRegistry = {
  cip103_discover: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_discover:params`,
      title: 'CIP-0103 Discover Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_discover:result`,
      title: 'CIP-0103 Discover Result',
      type: 'object',
      properties: {
        protocol: { type: 'string', const: CIP103_PROTOCOL },
        version: { type: 'string' },
        methods: {
          type: 'array',
          items: {
            type: 'string',
            enum: [...CIP103_SUPPORTED_METHODS],
          },
          uniqueItems: true,
        },
        scopes: scopesArraySchema,
      },
      required: ['protocol', 'version', 'methods', 'scopes'],
      additionalProperties: false,
    },
  },
  cip103_getVersion: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getVersion:params`,
      title: 'CIP-0103 Get Version Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getVersion:result`,
      title: 'CIP-0103 Get Version Result',
      type: 'object',
      properties: {
        version: { type: 'string' },
      },
      required: ['version'],
      additionalProperties: false,
    },
  },
  cip103_connect: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_connect:params`,
      title: 'CIP-0103 Connect Params',
      ...connectLikeParamsSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_connect:result`,
      title: 'CIP-0103 Connect Result',
      ...connectResultSchema,
    },
  },

  cip103_isConnected: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_isConnected:params`,
      title: 'CIP-0103 Is Connected Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_isConnected:result`,
      title: 'CIP-0103 Is Connected Result',
      ...connectResultSchema,
    },
  },
  cip103_status: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_status:params`,
      title: 'CIP-0103 Status Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_status:result`,
      title: 'CIP-0103 Status Result',
      type: 'object',
      additionalProperties: true,
    },
  },
  cip103_getSession: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getSession:params`,
      title: 'CIP-0103 Get Session Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getSession:result`,
      title: 'CIP-0103 Get Session Result',
      type: 'object',
      properties: {
        session: {
          anyOf: [sessionSchema, { type: 'null' }],
        },
      },
      required: ['session'],
      additionalProperties: false,
    },
  },
  cip103_disconnect: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_disconnect:params`,
      title: 'CIP-0103 Disconnect Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_disconnect:result`,
      title: 'CIP-0103 Disconnect Result',
      type: 'null',
    },
  },
  cip103_getNetwork: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getNetwork:params`,
      title: 'CIP-0103 Get Network Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getNetwork:result`,
      title: 'CIP-0103 Get Network Result',
      ...networkRefSchema,
    },
  },

  cip103_getActiveNetwork: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getActiveNetwork:params`,
      title: 'CIP-0103 Get Active Network Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getActiveNetwork:result`,
      title: 'CIP-0103 Get Active Network Result',
      ...networkRefSchema,
    },
  },
  cip103_getAccounts: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getAccounts:params`,
      title: 'CIP-0103 Get Accounts Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getAccounts:result`,
      title: 'CIP-0103 Get Accounts Result',
      type: 'array',
      items: accountSchema,
    },
  },
  cip103_listAccounts: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_listAccounts:params`,
      title: 'CIP-0103 List Accounts Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_listAccounts:result`,
      title: 'CIP-0103 List Accounts Result',
      type: 'array',
      items: accountSchema,
    },
  },

  cip103_getPrimaryAccount: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getPrimaryAccount:params`,
      title: 'CIP-0103 Get Primary Account Params',
      ...emptyObjectSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_getPrimaryAccount:result`,
      title: 'CIP-0103 Get Primary Account Result',
      ...accountSchema,
    },
  },
  cip103_requestAccounts: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_requestAccounts:params`,
      title: 'CIP-0103 Request Accounts Params',
      ...connectLikeParamsSchema,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_requestAccounts:result`,
      title: 'CIP-0103 Request Accounts Result',
      type: 'array',
      items: accountSchema,
    },
  },
  cip103_signMessage: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_signMessage:params`,
      title: 'CIP-0103 Sign Message Params',
      type: 'object',
      properties: {
        accountAddress: accountAddressSchema,
        message: jsonValueSchema,
        networkChainId: { type: 'string' },
      },
      required: ['message'],
      additionalProperties: false,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_signMessage:result`,
      title: 'CIP-0103 Sign Message Result',
      type: 'object',
      properties: {
        signature: { type: 'string' },
      },
      required: ['signature'],
      additionalProperties: false,
    },
  },
  cip103_signTransaction: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_signTransaction:params`,
      title: 'CIP-0103 Sign Transaction Params',
      type: 'object',
      properties: {
        accountAddress: accountAddressSchema,
        transaction: transactionObjectSchema,
        networkChainId: { type: 'string' },
      },
      required: ['accountAddress', 'transaction'],
      additionalProperties: false,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_signTransaction:result`,
      title: 'CIP-0103 Sign Transaction Result',
      type: 'object',
      properties: {
        signature: { type: 'string' },
      },
      required: ['signature'],
      additionalProperties: false,
    },
  },
  cip103_submitTransaction: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_submitTransaction:params`,
      title: 'CIP-0103 Submit Transaction Params',
      type: 'object',
      properties: {
        accountAddress: accountAddressSchema,
        transaction: transactionObjectSchema,
        networkChainId: { type: 'string' },
      },
      required: ['accountAddress', 'transaction'],
      additionalProperties: false,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_submitTransaction:result`,
      title: 'CIP-0103 Submit Transaction Result',
      type: 'object',
      properties: {
        transactionHash: { type: 'string' },
      },
      required: ['transactionHash'],
      additionalProperties: false,
    },
  },
  cip103_proposeTransaction: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_proposeTransaction:params`,
      title: 'CIP-0103 Propose Transaction Params',
      type: 'object',
      properties: {
        accountAddress: accountAddressSchema,
        transaction: transactionObjectSchema,
        networkChainId: { type: 'string' },
      },
      required: ['accountAddress', 'transaction'],
      additionalProperties: false,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_proposeTransaction:result`,
      title: 'CIP-0103 Propose Transaction Result',
      type: 'object',
      properties: {
        proposalId: { type: 'string' },
        status: {
          type: 'string',
          enum: ['accepted', 'rejected', 'pending'],
        },
      },
      required: ['proposalId', 'status'],
      additionalProperties: false,
    },
  },

  cip103_prepareExecute: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_prepareExecute:params`,
      title: 'CIP-0103 Prepare Execute Params',
      type: 'object',
      additionalProperties: true,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_prepareExecute:result`,
      title: 'CIP-0103 Prepare Execute Result',
      type: 'object',
      additionalProperties: true,
    },
  },
  cip103_prepareExecuteAndWait: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_prepareExecuteAndWait:params`,
      title: 'CIP-0103 Prepare Execute And Wait Params',
      type: 'object',
      additionalProperties: true,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_prepareExecuteAndWait:result`,
      title: 'CIP-0103 Prepare Execute And Wait Result',
      type: 'object',
      additionalProperties: true,
    },
  },
  cip103_ledgerApi: {
    params: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_ledgerApi:params`,
      title: 'CIP-0103 Ledger API Params',
      type: 'object',
      additionalProperties: true,
    },
    result: {
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_ledgerApi:result`,
      title: 'CIP-0103 Ledger API Result',
      type: 'object',
      additionalProperties: true,
    },
  },
};

/**
 * Gets the request/response schemas for a single CIP-0103 method.
 *
 * @param method - The method whose schemas should be returned.
 * @returns The method schema pair.
 */
export function getCip103MethodSchema(
  method: Cip103Method,
): Cip103MethodSchema {
  return cip103SchemaRegistry[method];
}

/**
 * Returns the full CIP-0103 schema registry.
 *
 * @returns The schema registry keyed by method name.
 */
export function getCip103SchemaRegistry(): Cip103SchemaRegistry {
  return cip103SchemaRegistry;
}
