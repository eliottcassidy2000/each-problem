# Transfer 656 — strong CRT ghost families
2026-12-30. Source: [S116n6, carry and ghost](https://github.com/eliottcassidy2000/math/commit/b8219ee04d10377870a22b18246d4d622b8e68c5). Extension of [S116n4](https://github.com/eliottcassidy2000/each-problem/commit/1c502b4b0add009ad7d0fc1d5dd0d8c832264315). All statements below concern Hamilton **path** counts, not cycle counts.

## Theorem
Every odd residue modulo 42 is realized by infinitely many strongly connected tournaments of distinct orders. In particular, the classes of the two exceptional counts 7 and 21 occur in strong tournaments; the residue data cannot alone explain either exact hole.

For any nonempty tournament A, let h=H(A) and
s=Σ_{∅≠U⊊V(A)} H(A[U])H(A[V(A)\U]).
Form T(A,r) from A, a singleton x, and a transitive r-block L (r≥1), by orienting A→x→L→A. It is strong (every pair of vertices in one block can connect through the other two). Then
H(T(A,r))=(2^r+1)h+(2^r−1)s.

Proof: Collapse consecutive runs in the three shores. Because transitions must follow the cyclic orientation and x occurs once, A and L can each occur at most twice. When neither splits, three rotations contribute 3h. When only A splits, the word A x L A contributes s. When only L splits, L A x L contributes (2^r−2)h: a nonempty proper initial subset of L is chosen, with its unique path, and the other subset has its unique path. When both split, L A x L A contributes (2^r−2)s. Exhaustive summation gives the formula.

The congruence 2^(r+6)=2^r mod 42 holds for r≥1 (mod 2,3,7 individually). Thus any witness extends by r→r+6j and gives distinct orders. The following finite seed table proves the remaining claim by exact arithmetic. A is encoded with lexicographic edge order i<j; the mask bit 1 means i→j and 0 means j→i.

| residue | |A| | mask | h | s | r | H(T) |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 5 | 12 | 11 | 78 | 6 | 5629 |
| 3 | 1 | 0 | 1 | 0 | 1 | 3 |
| 5 | 1 | 0 | 1 | 0 | 2 | 5 |
| 7 | 4 | 4 | 5 | 22 | 2 | 91 |
| 9 | 1 | 0 | 1 | 0 | 3 | 9 |
| 11 | 2 | 0 | 1 | 2 | 2 | 11 |
| 13 | 5 | 4 | 5 | 54 | 4 | 895 |
| 15 | 3 | 2 | 3 | 6 | 1 | 15 |
| 17 | 1 | 0 | 1 | 0 | 4 | 17 |
| 19 | 5 | 4 | 5 | 54 | 2 | 187 |
| 21 | 6 | 18 | 15 | 186 | 1 | 231 |
| 23 | 1 | 0 | 1 | 0 | 6 | 65 |
| 25 | 6 | 16 | 17 | 190 | 2 | 655 |
| 27 | 3 | 2 | 3 | 6 | 3 | 69 |
| 29 | 6 | 89 | 25 | 254 | 3 | 2003 |
| 31 | 4 | 4 | 5 | 22 | 3 | 199 |
| 33 | 1 | 0 | 1 | 0 | 5 | 33 |
| 35 | 6 | 20 | 19 | 218 | 2 | 749 |
| 37 | 4 | 4 | 5 | 22 | 1 | 37 |
| 39 | 5 | 0 | 1 | 30 | 5 | 963 |
| 41 | 6 | 146 | 31 | 266 | 3 | 2141 |

The table is independently checked by subset path dynamic programming on all 42 strong boards at r and r+6, not just by the formula. Algorithm: for each singleton i initialize D({i},i)=1; in increasing subset size, extend D(U,i) to D(U∪{j},j) when i→j and j∉U. Sum the full-set last-vertex states. Apply the same algorithm to A for all subsets to read h and s. The largest board in this replay has at most 18 sites, all counts exact integers below 2^53. The seed search exhausted masks through order six until all residue classes appeared (cumulative coverage 6,7,9,12,16,21).

## Interpretation
The actual H=7 and H=21 holes remain; here the corresponding seeds have H=91 and H=231. This distinguishes finite-state CRT reachability from exact height, just as the marked heptagon lift preserves a geometric address while failing to recover physical Collatz height. The cyclic block is the rooted analogue of a three-shore Moore triangle, and its two split runs use the named paired register familiar from the return-fiber checkerboards. The previous all-cell result was based on ordered sums, not strong tournaments. This construction closes that particular gap, **not** strong Chan–Pak. Next: characterize simultaneous packing-coordinate and residue reachability with the same cyclic join.
