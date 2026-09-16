/**
 * Persistent LRU cache: the "recent files" list in an empty palette.
 *
 * Immutable so it can live in React state: `touch` returns a new cache rather
 * than mutating. Insertion order of the Map is the recency order, so eviction
 * is just dropping the trailing keys past capacity.
 */
export class LRU<K> {
  private constructor(
    private readonly capacity: number,
    private readonly order: readonly K[],
  ) {}

  static empty<K>(capacity: number): LRU<K> {
    return new LRU<K>(capacity, []);
  }

  /** Mark `key` as most recently used, evicting the least recent past capacity. */
  touch(key: K): LRU<K> {
    const next = [key, ...this.order.filter((k) => k !== key)].slice(0, this.capacity);
    return new LRU<K>(this.capacity, next);
  }

  /** Most recently used first. */
  keys(): readonly K[] {
    return this.order;
  }

  get size(): number {
    return this.order.length;
  }
}
