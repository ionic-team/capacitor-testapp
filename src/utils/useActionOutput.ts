import { useCallback, useState } from 'react';

interface ActionOutput {
  readonly output: string;
  readonly setOutput: (value: string) => void;
  readonly run: (
    label: string,
    action: () => Promise<unknown>,
  ) => Promise<void>;
}

const formatValue = (value: unknown): string => {
  if (value === undefined) {
    return 'OK (no result)';
  }
  if (
    value instanceof Error ||
    (typeof value === 'object' && value !== null && 'message' in value)
  ) {
    const { name, message, code, data } = value as Record<string, unknown>;
    return JSON.stringify({ name, code, message, data }, null, 2);
  }
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
};

/**
 * Keeps the text shown in a result card and runs plugin calls, rendering either
 * the resolved value or the rejection (Capacitor errors expose `code` / `message`).
 */
const useActionOutput = (): ActionOutput => {
  const [output, setOutput] = useState('');

  const run = useCallback(
    async (label: string, action: () => Promise<unknown>): Promise<void> => {
      try {
        const result = await action();
        setOutput(`${label}\n${formatValue(result)}`);
      } catch (error) {
        console.error(label, error);
        setOutput(`${label} FAILED\n${formatValue(error)}`);
      }
    },
    [],
  );

  return { output, setOutput, run };
};

export default useActionOutput;
