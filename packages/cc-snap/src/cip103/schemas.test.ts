import {
  CIP103_PROTOCOL,
  CIP103_SUPPORTED_METHODS,
  CIP103_SUPPORTED_SCOPES,
} from './constants';
import {
  CIP103_JSON_SCHEMA_DRAFT,
  cip103SchemaRegistry,
  getCip103MethodSchema,
  getCip103SchemaRegistry,
} from './schemas';

describe('cip103 schema registry', () => {
  it('contains schemas for every supported CIP-0103 method', () => {
    expect(Object.keys(cip103SchemaRegistry).sort()).toStrictEqual(
      [...CIP103_SUPPORTED_METHODS].sort(),
    );
  });

  it('returns a schema pair for a specific method', () => {
    const schema = getCip103MethodSchema('cip103_connect');

    expect(schema.params).toMatchObject({
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_connect:params`,
      type: 'object',
    });

    expect(schema.result).toMatchObject({
      $schema: CIP103_JSON_SCHEMA_DRAFT,
      $id: `${CIP103_PROTOCOL}:cip103_connect:result`,
      type: 'object',
      required: ['session'],
    });
  });

  it('returns the full registry', () => {
    expect(getCip103SchemaRegistry()).toBe(cip103SchemaRegistry);
  });

  it('defines discover result schema with protocol, methods, and scopes', () => {
    const discoverSchema = getCip103MethodSchema('cip103_discover').result;

    expect(discoverSchema).toMatchObject({
      type: 'object',
      required: ['protocol', 'version', 'methods', 'scopes'],
      additionalProperties: false,
      properties: {
        protocol: { type: 'string', const: CIP103_PROTOCOL },
      },
    });

    expect(discoverSchema.properties?.methods).toMatchObject({
      type: 'array',
      uniqueItems: true,
    });

    expect(discoverSchema.properties?.scopes).toMatchObject({
      type: 'array',
      uniqueItems: true,
      items: {
        type: 'string',
        enum: [...CIP103_SUPPORTED_SCOPES],
      },
    });
  });

  it('includes getSession in the registry', () => {
    const schema = getCip103MethodSchema('cip103_getSession');

    expect(schema.params).toMatchObject({
      type: 'object',
      additionalProperties: false,
    });

    expect(schema.result).toMatchObject({
      type: 'object',
      required: ['session'],
      additionalProperties: false,
    });
  });

  it('includes getNetwork in the registry', () => {
    const schema = getCip103MethodSchema('cip103_getNetwork');

    expect(schema.params).toMatchObject({
      type: 'object',
      additionalProperties: false,
    });

    expect(schema.result).toMatchObject({
      type: 'object',
      required: ['network'],
      additionalProperties: false,
    });

    expect(schema.result.properties?.network).toMatchObject({
      type: 'object',
      required: ['chainId'],
      additionalProperties: false,
    });
  });

  it('defines signing parameter schemas', () => {
    const signMessage = getCip103MethodSchema('cip103_signMessage').params;
    const signTransaction = getCip103MethodSchema(
      'cip103_signTransaction',
    ).params;

    expect(signMessage).toMatchObject({
      type: 'object',
      required: ['accountAddress', 'message'],
      additionalProperties: false,
    });

    expect(signTransaction).toMatchObject({
      type: 'object',
      required: ['accountAddress', 'transaction'],
      additionalProperties: false,
    });
  });
});
