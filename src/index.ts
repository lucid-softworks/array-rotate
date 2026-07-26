import { invariant } from "@lucid-softworks/invariant";

/** Rotates right for positive offsets and left for negative offsets. */
export function rotate<TValue>(
  values: readonly TValue[],
  offset: number,
): TValue[] {
  invariant(Number.isInteger(offset), "offset must be an integer");

  if (values.length === 0) {
    return [];
  }

  const normalized = ((offset % values.length) + values.length) % values.length;
  return normalized === 0
    ? values.slice()
    : values.slice(-normalized).concat(values.slice(0, -normalized));
}
