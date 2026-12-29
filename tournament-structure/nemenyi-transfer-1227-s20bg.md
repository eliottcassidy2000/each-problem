# The metagraph becomes nonplanar exactly at order five

Source: [S20bg](https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400). The archived inference V−E+F=2 from V=12,E=30 assumes the very embedding that was to be proved. For the simple arc-flip metagraph G_n on isomorphism classes, the threshold for planarity is exactly n=5.

At n≤4 there are at most four classes, so the simple graph is planar. At n=5 canonical masks, with bit k on the kth lexicographic pair i<j denoting i→j, are 0, 2, 4, 5, 8, 9, 10, 11, 12, 40, 41, 76. A literal K_{3,3} subgraph has shores {0,10,12} and {4,8,9}. Every cross adjacency is in the following replayed adjacency list:
- 0: 2, 4, 5, 8, 9, 11
- 2: 0, 4, 10
- 4: 0, 2, 5, 8, 10, 12, 41
- 5: 0, 4, 9, 40
- 8: 0, 4, 9, 10, 12, 40
- 9: 0, 5, 8, 10, 11, 12, 41
- 10: 2, 4, 8, 9, 11, 12, 41
- 11: 0, 9, 10
- 12: 4, 8, 9, 10, 41, 76
- 40: 5, 8, 41
- 41: 4, 9, 10, 12, 40, 76
- 76: 12, 41
Replay: enumerate masks 0..1023; take the minimum mask after every permutation; connect the canonical masks of b and b XOR 2^k when different. This also gives degree 2 at mask76; a simple planar graph with 12 vertices and 30 edges would be maximal planar, hence minimum degree at least 3. The two tests are independent.

For all n≥5, adjoining n−5 transitive universal sources embeds G_5 as a subgraph of G_n. At each step the newly adjoined source is the unique source and its deletion recovers the old object up to isomorphism; the original flip edges persist. So no later order becomes planar. The archive's icosahedral f-vector echo is real but cannot be spherical topology. There is no need for a genus calculation to certify the transition. This is the simple graph, not the looped weighted Markov quotient.
