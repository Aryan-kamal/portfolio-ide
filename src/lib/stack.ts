/**
 * Visit history, as a stack.
 *
 * Closing the active tab pops until it finds a file that is still open, so you
 * land back on the thing you were actually reading, not on whatever happens to
 * sit next to it in the tab strip.
 */

const LIMIT = 20;

export function push(stack: readonly string[], id: string): readonly string[] {
  return [...stack, id].slice(-LIMIT);
}

export function pop(stack: readonly string[]): { top: string | null; rest: readonly string[] } {
  if (stack.length === 0) return { top: null, rest: stack };
  return { top: stack[stack.length - 1], rest: stack.slice(0, -1) };
}

/** Pop until the top is a member of `open`. Used when the active tab closes. */
export function popUntilOpen(
  stack: readonly string[],
  open: readonly string[],
): { top: string | null; rest: readonly string[] } {
  let rest = stack;
  for (;;) {
    const { top, rest: next } = pop(rest);
    if (top === null) return { top: null, rest: next };
    rest = next;
    if (open.includes(top)) return { top, rest };
  }
}
