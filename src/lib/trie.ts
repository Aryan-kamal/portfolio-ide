/**
 * Prefix trie backing the ⌘P palette.
 *
 * Every file is indexed under a handful of keywords; each node carries the set
 * of file ids reachable beneath it, so `search` is O(len(prefix)) and results
 * land on the first keystroke rather than after a scan of all files.
 */

class TrieNode {
  readonly children = new Map<string, TrieNode>();
  readonly ids = new Set<string>();
}

export class Trie {
  private readonly root = new TrieNode();

  insert(word: string, id: string): void {
    let node = this.root;
    for (const ch of word.toLowerCase()) {
      let next = node.children.get(ch);
      if (!next) {
        next = new TrieNode();
        node.children.set(ch, next);
      }
      node = next;
      node.ids.add(id);
    }
  }

  search(prefix: string): string[] {
    let node: TrieNode | undefined = this.root;
    for (const ch of prefix.toLowerCase()) {
      node = node.children.get(ch);
      if (!node) return [];
    }
    return Array.from(node.ids);
  }
}
