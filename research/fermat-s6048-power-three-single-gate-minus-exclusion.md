# S6048 — exact one-gate minus obstruction through seven exterior vertices

Historical source: [power-three return gates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_power_three_return_gates_20261118/README.md). The archive constructs all plus powers, and minus through 2187; its one-gate pure minus propagation remains open.

**New finite exclusion.** For every marked exterior D of at most seven vertices with nonempty matching-number-one out→in return graph, no transitive last-twin expansion realizes both κ_k−2h_k=−1 and W_k=C·3^k for every k≥0. At exterior size seven this remains impossible even if required only for k≥1 (hence for any eventual tail). Here h_k=H(D with k old twins), κ_k=h_(k+1), and W_k counts two labelled possibly empty slots with slot P ending at an in-contact if nonempty. All old twins beat the last mark.

The return matching of size one bounds the visit count by two in h and three in W. For k≥1, assignments of clone names onto j visits contribute j! S(k,j), so h_k=A2^k+B and W_k=C3^k+D2^k+E, with coefficients independent of k. Thus stable minus iff h_2−2h_1=−1, pure W iff W_2=3W_1 and W_3=9W_1. These tests are sufficient as well as necessary on the full positive tail, by independence of three distinct exponential bases. At k=0 test h_1−2h_0 and W_1−3W_0 separately. No asymptotic cancellation can hide a nonzero lower mode.

## Exhaustive replay
For n=3,4,5,6 all labeled marked D with an actual gate were enumerated (masks q=1..2^n−2); count of gate charts, first minus, stable minus, pure W:
| n | gate | first minus | stable from zero | pure |
|---|---:|---:|---:|---:|
|3|36|12|12|0|
|4|640|216|168|0|
|5|15040|3120|2400|0|
|6|553728|59040|43200|0|
n<3 has no minus seed (direct inspection). At n=7 use the 56 unlabeled order-six tournaments as parents, then all 64 vertex extensions and all 126 nonconstant contacts. Each seven-vertex board is represented; repetitions are retained, so these counts are charts rather than isomorphism classes. Of 63,792 gate charts, 2,710 pass first minus, 1,554 pass stable minus from zero, 18 pass additionally W1=3W0, zero satisfy the next tests. For the *shifted* test, 2,648 pass h2−2h1=−1; 21 pass W2=3W1, none W3=9W1. Smaller eventual-tail candidates would extend by neutral ordinal singleton padding after the full marked component to size seven, preserving h and W and the gate, so the shifted exclusion extends to them as well.

A misleading first hit uses rows (4,65,66,7,15,95,25), q=4. h=25,49,97,193 and W=504,1512,4488,13320. Exactly h_k=24·2^k+1 and W_k=480·3^k+48·2^k−24. Thus one perfect triple and permanently correct unit defect still do not give a ternary transfer. The second triple misses by 48, the third by 144. The old plus mechanism is not disproved, and larger cores, changing gates, other moves and unrestricted Chan–Pak remain open.

## Reproduction pseudocode (integer subset DP)
For every D and q, collect edges (i,j) with q_i=1,q_j=0,D_i→j. Keep nonempty set iff all edges share their first coordinate or all share their second (matching number one). Let clone(D,q,k) retain D, add k copies beating the q-set and beaten by its complement, and orient the copies transitively by increasing index. New mark contacts remain q.

For each clone graph rows r, compute f[S,i] by initializing f[{i},i]=1 then in increasing subset order add f[S,i] to f[S∪{j},j] for every outgoing unused j. Set H[∅]=1, H[S]=∑_i f[S,i]; B[∅]=1, B[S]=∑_{i:q_i=0} f[S,i]. Return h=H[V], W=∑_{S⊆V} B[S] H[V−S]. All old clones have q_i=0. For n≤6 enumerate all upper-triangle bit masks (first pair least significant, 1 means i→j). For n=7 orbit-prune n=6 by marking all 720 label permutations of each first unmarked mask; extend all 56 representatives by every contact vector. This gives the charts above; the DP order is at most ten, and all integers are exactly representable.

## Cross-indexes
- [S6041 moving-slot Hamilton cover density](https://github.com/eliottcassidy2000/each-problem/commit/804cd8eddeb0d4d17982bb500154ce999a5685bf): same distinction between leading visit capacity and lower modes.
- [S6034 blue probe return losses](https://github.com/eliottcassidy2000/each-problem/commit/b63383d8a8aa367990d5e2012e83460837e78302): two returns have nontrivial correction even after the largest base agrees.
- [S6045 mixed local selector](https://github.com/eliottcassidy2000/each-problem/commit/f6c9b1924d811d056a3737cf1a664272d6e62749): modular coverage cannot cancel growing lower modes.
- Kaczynski [S211 named gate fiber](https://github.com/eliottcassidy2000/each-problem/commit/bf205fd51743c6893402346c2863e7da5d239a1c): physical return path existence differs from its coarse count; our named gate controls degree but not its coefficient.
