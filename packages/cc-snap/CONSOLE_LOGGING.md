# Console Logging in CC Snap

## Overview

This snap has been configured to automatically remove `console.log` statements (and related debug logging) from production builds to address security and privacy concerns, including the potential logging of personally identifiable information (PII).

## What Gets Removed

The build process automatically strips the following console methods from the production bundle:
- `console.log`
- `console.info`
- `console.debug`
- `console.trace`

## What Is Preserved

The following console methods are **preserved** for critical error reporting:
- `console.error`
- `console.warn`

## How It Works

The removal is handled at build-time using Terser (a JavaScript minifier) configured in `snap.config.ts`. When you run `yarn build`, the Terser plugin automatically removes the specified console statements from the final bundle.

## Development vs Production

- **Development**: All console statements work normally when running `yarn start` or `yarn watch`. You can use `console.log` for debugging during development.
- **Production**: When you run `yarn build`, console.log/info/debug/trace are automatically stripped from the output bundle.

## Best Practices

While console.log statements are removed from production builds, we recommend using the logger utility (`src/utils/logger.ts`) for consistency:

```typescript
import { logger } from './utils/logger';

// Instead of console.log()
logger.log('Debug message');
logger.info('Info message');
logger.debug('Debug message');

// For errors and warnings (these are NOT removed)
logger.error('Error message');
logger.warn('Warning message');
```

The logger utility respects the `LOG_LEVEL` environment variable, which defaults to `OFF` (0) in production.

## ESLint Warnings

ESLint has been configured to warn against using console methods directly (except `console.error` and `console.warn`). These are warnings, not errors, so they won't block your build, but they serve as a reminder to use the logger utility.

## Verification

You can verify that console.log has been removed from a build by running:

```bash
yarn build
grep -o "console\.log" dist/bundle.js | wc -l
# Should return 0 or 1 (the 1 would be a string reference in a library, not an actual call)
```

## For More Information

- See `snap.config.ts` for the Terser configuration
- See `.eslintrc.js` for the ESLint rule configuration
- See `src/utils/logger.ts` for the logger implementation
