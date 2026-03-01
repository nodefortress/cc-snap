// This script reads and prints the JSON in a user-friendly, readable way.
// It recursively formats nested structures and handles lists/maps generically.

/**
 *
 * @param obj
 */
function deepClean(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map((item) => deepClean(item));
  } else if (obj && typeof obj === 'object') {
    const result = {};
    Object.keys(obj).forEach((key) => {
      if (key === 'extraArgs' || key === 'lfVersion') {
        return;
      }

      const cleaned = deepClean(obj[key]);

      // Only add non-empty objects, arrays, or primitives
      if (typeof cleaned === 'object' && cleaned !== null) {
        if (Array.isArray(cleaned)) {
          if (cleaned.length > 0) {
            result[key] = cleaned;
          }
        } else if (Object.keys(cleaned).length > 0) {
          result[key] = cleaned;
        }
      } else if (cleaned !== undefined) {
        result[key] = cleaned;
      }
    });
    return result;
  }
  return obj;
}

/**
 *
 * @param value
 * @param indent
 * @param lines
 */
function printValueToLines(
  value: any,
  indent = 0,
  lines: string[] = [],
): string[] {
  const pad = ' '.repeat(indent);

  value = deepClean(value);

  if (value === null || value === undefined) {
    lines.push(pad + String(value));
    return lines;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      lines.push(`${pad}[]`);
    } else {
      value.forEach((item) => {
        printValueToLines(item, indent + 2, lines);
      });
    }
    return lines;
  }

  if (typeof value === 'object') {
    // Special handling for fieldsList arrays
    if (
      Array.isArray(value.fieldsList) &&
      value.fieldsList.every(
        (f) => f && f.label && Object.prototype.hasOwnProperty.call(f, 'value'),
      )
    ) {
      // Some fields (like `extraArgs`) are represented as a *field label* inside fieldsList,
      // so they won't be removed by key-based cleaning.
      value.fieldsList
        .filter(
          (field) =>
            field && field.label !== 'extraArgs' && field.label !== 'lfVersion',
        )
        .forEach((field) => {
          if (
            field &&
            typeof field.value === 'object' &&
            field.value !== null
          ) {
            lines.push(`${pad + field.label}:`);
            printValueToLines(field.value, indent + 2, lines);
          } else {
            lines.push(`${pad + field.label}: ${String(field.value)}`);
          }
        });

      Object.keys(value).forEach((key) => {
        if (key === 'fieldsList' || key === 'metadata') {
          return;
        }

        const v = deepClean(value[key]);
        if (typeof v === 'object' && v !== null) {
          lines.push(`${pad + key}:`);
          printValueToLines(v, indent + 2, lines);
        } else {
          lines.push(`${pad + key}: ${String(v)}`);
        }
      });

      return lines;
    }

    // Special handling for nodesList arrays
    if (Array.isArray(value.nodesList)) {
      value.nodesList.forEach((node) => {
        node = deepClean(node);
        if (node?.v1?.fetch) {
          return;
        }

        if (node.nodeId !== undefined) {
          lines.push(`${pad}nodeId: ${String(node.nodeId)}`);
        }

        if (node.v1 && typeof node.v1 === 'object') {
          Object.keys(node.v1).forEach((key) => {
            if (key === 'fetch') {
              return;
            }
            printValueToLines(node.v1[key], indent + 2, lines);
          });
        }
      });

      Object.keys(value).forEach((key) => {
        if (key === 'nodesList' || key === 'metadata') {
          return;
        }

        const v = deepClean(value[key]);
        if (typeof v === 'object' && v !== null) {
          lines.push(`${pad + key}:`);
          printValueToLines(v, indent + 2, lines);
        } else {
          lines.push(`${pad + key}: ${String(v)}`);
        }
      });

      return lines;
    }

    const keys = Object.keys(value).filter((k) => k !== 'metadata');
    if (keys.length === 0) {
      lines.push(`${pad}{}`);
      return lines;
    }

    keys.forEach((key) => {
      const v = deepClean(value[key]);
      if (typeof v === 'object' && v !== null) {
        lines.push(`${pad + key}:`);
        printValueToLines(v, indent + 2, lines);
      } else {
        lines.push(`${pad + key}: ${String(v)}`);
      }
    });

    return lines;
  }

  lines.push(pad + String(value));
  return lines;
}

/**
 *
 * @param preparedTx
 */
export function formatPreparedTransaction(preparedTx: any): string {
  const lines = printValueToLines(preparedTx, 0, []);
  return lines.join('\n');
}
