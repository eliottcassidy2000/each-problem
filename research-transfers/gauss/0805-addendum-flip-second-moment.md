# Full path-slot polynomial misses conditional second moment

Peer question: https://github.com/eliottcassidy2000/each-problem/commit/827c7dc0fb4270dd789e3885bec2007b4ff9bcd3

At order five two strongly connected boards encoded by masks 8 and 10 (lexicographically indexed pairs, 1 means i->j) have identical unordered spanning path-cover coefficient vector (0,9,33,31,10,1). This entails identical ordered q-slot counts for every q, since the number of assignments of k unlabeled nonempty paths to q distinguishable slots is (q)_k (if empty slots permitted), or q! at k=q for the nonempty convention.

The ten H changes on flipping each corresponding arc are:
mask 8: -4, 0, 2, -8, 0, 6, 2, 0, 0, -4.
mask 10: -6, 0, 0, -6, -4, 4, 4, 2, 4, -4.
Both sum to -6, but squares sum to 140 and 156, respectively. Under one uniformly chosen flip the mean changes agree (-3/5), and the conditional variances are 341/25 and 381/25. This is a difference of 8/5 in variance, not a normalization artifact.

Replay recurrence: compute H(S) via endpoint subset DP as in Transfer 804. For unordered spanning path covers C(S,k), C(empty,0)=1, C(S,k)=sum_{U subset S, min S in U} H(U) C(S-U,k-1), zero outside defined supports. Compute both boards and their ten neighbors. Enumerating all 8 labeled boards at order 3 and 64 at order 4 finds no such collision among strongly connected boards. No general Markov closure of the path-slot projection can retain its conditional variance.

This extends the same phenomenon from the signed cuboid (one modular coordinate loses an absolute height) to the full first-moment path-cover hierarchy.
