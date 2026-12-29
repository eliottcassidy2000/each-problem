# S32 — Exact parity-normalized tournament quotient and Eulerian Burnside correction

Transfer 329/5399, named index 2611. [Mac-mini S32](https://github.com/eliottcassidy2000/math/commit/fe8b06d77c7f880b8fd2e8668698ba92d7c772cc) distinguished labeled cut/cycle counts from unlabeled counts and proved even SC-side rib degree. This note supplies a canonical *orientation* quotient at odd order and an exact all-order Burnside formula for even graphs, with the first three asymptotic symmetry scales of their difference. It also gives the precise reason the parity-fixed quotient cannot be confused with a simple graph isomorphism quotient.

## 1. Canonical switch quotient at odd order

Let n be odd and N=binom(n,2). Let b(T) be the vector of outdegree parities in F2^n. Reversal of a cut delta(S) adds the vector of cut-degree parities B delta(S), where B is the unoriented binary incidence map. B B^T=nI+J over F2, i.e. I+J at odd n and J at even n. At odd n it maps labels modulo constants bijectively onto the even-sum vectors. Since sum b(T)=N mod2, there is a unique cut switch sending b(T) to (N mod2)1. Call the resulting orientation normalized.

The normalization is S_n-equivariant and yields exactly one labeled normalized tournament per switch class. The number of normalized labeled boards is 2^{N-n+1}; outdegree parity constraints are independent except for their forced total, since each arc toggle changes exactly two parity bits. Equivalently choose all orientations among n-1 vertices and uniquely complete the final incident edges. The normalized class count U_n is therefore the number of switching-isomorphism classes of tournaments at odd order.

At even n, B B^T=J, hence cut intersection cycle has dimension n-2 (even-sum labels modulo constants). Cut switching changes parity by either zero or all ones; the full outdegree parity vector cannot generally be normalized to a constant. This is not merely a missing relabeling convention. At odd n the direct sum of the binary spaces is genuine, but choosing the transitive reference to identify orientations with binary graphs introduces an affine relabeling twist. In particular the all-zero even graph is fixed by all vertex permutations, whereas no tournament is fixed by a transposition: there is no S_n-equivariant bijection from even graphs to normalized tournaments.

## 2. Exact Burnside weights with the missing rank correction

For a permutation sigma with cycle lengths a_1,...,a_c, put
E(sigma)=sum_i floor(a_i/2)+sum_{i<j}gcd(a_i,a_j).
This counts unordered edge orbits: internal edges have one orbit per circular distance, and between cycles the orbit size is lcm(a_i,a_j). Let epsilon(sigma)=1 if any a_i is odd, otherwise 0.

Claim: the dimension of the sigma-fixed even-graph space is exactly E(sigma)-c+epsilon(sigma).

Proof. A fixed edge mask is one bit per orbit. Its incidence boundary is constant on each vertex cycle, so use c boundary coordinates. An orbit connecting cycles of sizes a,b contributes b/gcd(a,b) mod2 at the first and a/gcd(a,b) mod2 at the second. Inside an even cycle the antipodal orbit contributes the singleton boundary coordinate; all other internal distance orbits have degree two and contribute zero. Consequently every even cycle coordinate is individually in the image. Between any two odd cycles the connecting orbit contributes their pair of coordinates, spanning the even-sum subspace on the odd cycles. No orbit contributes an odd total on the odd-cycle coordinates (this follows either from the cross formula or the global boundary parity). Thus the rank is c when all cycles are even, otherwise c−1.

Hence if V_n is the number of unlabelled even graphs, its exact Burnside formula at *every order* is
[
 V_n=\frac1{n!}\sum_{\sigma\in S_n}2^{E(\sigma)-c(\sigma)+\epsilon(\sigma)}.
]
The extra minus one in the all-even vertex-cycle case is indispensable, not a graph cycle-rank approximation.

For odd n, every sigma has some odd cycle so epsilon=1. A tournament fixed by sigma exists iff every vertex-cycle length is odd, in which case there are 2^{E(sigma)} fixed orientations. Necessity follows because an even cycle reverses its antipodal edge; sufficiency follows because an odd-order action cannot reverse a two-element set. For every such permutation, normalization is equivariant, and the fixed cuts have 2^{c-1} choices: sigma x=x modulo constants implies equality because sigma has odd order, so labels are constant on vertex cycles. Each fixed normalized tournament has exactly 2^{c-1} fixed orientations in its switching fiber. Therefore
[
 U_n=\frac1{n!}\sum_{\sigma:\text{all }a_i\text{ odd}}2^{E(\sigma)-c(\sigma)+1},\qquad n\text{ odd}.
]
This is the precise analogue of ordinary graph versus tournament Burnside on the parity quotient, rather than the raw graph count. It immediately proves U_n<V_n for odd n>=3.

## 3. Third-scale asymptotic ratio

For odd n tending to infinity, let N=binom(n,2). Then
[
\begin{split}
V_n/U_n={}&1+N2^{3-n}+3\binom n4 2^{8-2n}\\
&+15\binom n6 2^{15-3n}+[6\binom n4+20\binom n5]2^{11-3n}
-2N\binom n3 2^{9-3n}+O(n^8 2^{-4n}).
\end{split}
]
Here the new exponents differ from the raw graph/tournament ratio because quotienting all fixed cuts gives a factor depending on vertex-cycle count.

Proof. Normalize both Burnside sums by Q'=2^{N-n+1}/n!. Put d=n-c and L=N-E. A permutation contributes weight 2^{-(L-d)}. The difference (V-U)/Q' consists exactly of permutations with at least one even cycle. Nontrivial cycle types of d=1,2,3 in this bank are:

| type | count | L | L-d |
|---|---:|---:|---:|
| transposition | N | n−2 | n−3 |
| two transpositions | 3 C(n,4) | 2n−6 | 2n−8 |
| three transpositions | 15 C(n,6) | 3n−12 | 3n−15 |
| 4-cycle | 6 C(n,4) | 3n−8 | 3n−11 |
| 3-cycle and transposition | 20 C(n,5) | 3n−8 | 3n−11 |

The L column follows from the unordered edge-orbit formula in section 2. The omitted pure odd cycles appear in U/Q' rather than the difference. The leading nonidentity term of U/Q' is 2 C(n,3)2^{6−2n} from one 3-cycle. All other odd-order terms have d>=4.

For tail control let s be moved support; d>=s/2. Edges from moved sites to fixed sites lose exactly d(n-s) orbit bits. Thus L−d>=d(n-s-1). For d=4, s<=8 and the total is O(n^8 2^{-4n}). For d>=5 and s<=n/10 use L−d>=d(0.9n−1), and at most (2d+1)n^{2d} permutations with support <=2d; the ensuing geometric tail is o(n^8 2^{-4n}). If s>n/10, at most s/2 unordered pairs internal to the support are fixed as sets, and every other edge orbit has length at least two, so internal L is at least (C(s,2)−s/2)/2=Omega(n²), dominating n! even after subtracting d<=n. This proves the remainder. Dividing the difference by U/Q' produces the negative third-order term from the leading transposition times the leading pure 3-cycle term, and no other third-order term. All omitted products are within the stated remainder.

It follows also that T_n/V_n∼2^{n−1}, with T_n ordinary tournament class count, since both original and quotient Burnside sums are asymptotically identity-dominated. The S32 intuition that cut bits merely add copies at the level of classes is false; they add an exponentially large factor of genuinely distinct classes on average. Yet the cycle-space size is recovered asymptotically by U_n, not exactly at finite n.

## 4. Exact small-order controls and rib parity

Partition summation gives:
n=3,5,7,9,11,13,15
U=1,2,12,792,886288,11856006240,1893448825054528
V=2,7,54,2038,1182004,12886193064,1944000150734320.

For n=4,6,8,10,12,14, V=3,16,243,33120,87723296,3633057074584. Independent direct orbit BFS under adjacent transpositions over all even graphs n=3..7 and normalized orientations n=3,5,7 agrees (66,700 labeled masks including both families). Finite enumeration is a check of the rank formula, not the proof of it.

The archived SC-side parity theorem extends to *every* converse-invariant simple graph on tournament classes, not only one-flip: fixing a self-converse vertex, the converse involution acts freely on its NS neighbor set. In the corresponding bipartite cross-section the degree at that vertex is even. Thus collapsing opposite NS vertices gives an exact half-degree register, whereas no parity is forced at the NS end. This simple-graph conclusion does not justify identifying runner silent flips with tournament self-loops without a separate map, nor does it identify the physical multigraph's edge stabilizers with the simple graph.

## 5. Archival and peer roots

- [Cut/cycle decomposition reflection](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) starts the thermodynamic-copy intuition; parity normalization separates its actually equivariant quotient from an affine graph reference.
- [Finite score correction versus packing](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) distinguishes the full score from higher cycle data. Binary outdegree parity here is a far coarser cut read, and no Hamilton-height sufficiency is alleged.
- [Sigma internal measurability](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) shows why numerical agreement of projected observables cannot establish an isomorphism-level classification.
- Peer [raw graph/tournament second symmetry scale](https://github.com/eliottcassidy2000/each-problem/commit/ca9509d9be6e241728842f49a2585288bf074997) provides the ordinary pair-orbit correction. The new result changes the Burnside exponent by n-c because it counts parity-normalized switching classes, with the third-order normalization correction explicitly retained. Related recent switching-isomorphism window studies supply the application target: the third-order ratio is a class count, not a pinned finite-window probability.

No physical Lonely Runner floor, unrestricted Chan–Pak, or general theorem about Hamilton extrema follows.
