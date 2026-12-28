# Twin-free Eulerian graphs: invariant-partition Burnside correction

Extends Erdős's [labelled true-twin Möbius inversion](https://github.com/eliottcassidy2000/each-problem/commit/ff13d4d6d8b9e7b8a08f83a05544223796386146), Ramanujan's marked parity contraction, and the [signed Eulerian Burnside framework](https://github.com/eliottcassidy2000/each-problem/commit/690a3971a21e3f055bdc173f8cde6e8edf192458). This counts twin-free Eulerian isomorphism classes exactly; they need not be Royle-even.

Let sigma be a permutation of n>=1 sites. Let P_sigma be the lattice of sigma-invariant partitions, refinement order, with bottom the singleton partition. A graph's true-twin equivalence uses equal closed neighborhoods (and contains clique blocks). If the graph is sigma-fixed, this partition is sigma-invariant. For pi in P_sigma impose that every block is a true-twin clique, allowing even further twins across blocks.

**Fixed lift formula.** The induced sigma on the blocks has c cycles of lengths l_i with each cycle's constant block size parity w_i in {0,1}. Put
```
E = sum_i floor(l_i/2) + sum_{i<j} gcd(l_i,l_j).
epsilon = 1 if some w_i=1 and l_i odd, else 0.
```
If any even-sized block orbit i (w_i=0) has no odd-sized block orbit j with v_2(l_j)<=v_2(l_i), then F_sigma(pi)=0. Otherwise
```
F_sigma(pi) = 2^(E-c+epsilon).
```
For odd n the criterion always holds (some odd-size block has odd orbit length); epsilon=1. For even n the valuation test is essential.

Proof. Each pair of distinct blocks is either completely joined or has no edges. In a fixed graph its contact is constant on each unordered block-pair orbit, giving E free bits: within a cycle of length l, pairs are classified by circular distance 1..floor(l/2); between cycles there are gcd(l_i,l_j) orbits. For vertex in block u of size m_u, Eulerian degree equation mod 2 is sum_{v != u} w_v b_uv = 1-w_u. Invariance reduces this to one equation per block orbit. In a pair-contact orbit between cycles i,j, each block in i sees l_j/gcd(l_i,l_j) contacts. Hence the coefficient at row i is w_j times 1[v2(l_j)<=v2(l_i)], and the symmetric rule holds at row j. On an orbit of even-sized blocks, all internal contacts are parity-invisible; its row is nonzero exactly when an eligible odd-sized cycle exists. Every eligible cross-orbit bit pivots only that even row. Thus those rows are independently satisfiable with the RHS 1.

For odd-size block cycles the RHS is zero. Within an even-length such cycle the antipodal contact is an independent unit pivot in its own row (each block meets one antipode); all other internal distance classes contribute degree 2. Between two odd-length odd-size cycles each pair orbit supplies the sum of their two unit vectors. Between an odd-length and an even-length odd-size cycle the only nonzero coefficient occurs in the latter row. Consequently the odd-size rows have full rank except for exactly one dependency if any odd-length cycle is present: their odd-length row sum vanishes. This supplies rank c-epsilon, with consistency as stated. The number of binary solutions is the formula.

**Forget the marks.** Let mu_sigma(0,pi) be the ordinary Möbius function of P_sigma, computable by mu_sigma(0,0)=1 and mu_sigma(0,pi)=-sum_{rho<pi}mu_sigma(0,rho). Then the number of sigma-fixed true-twin-free Eulerian graphs is
```
G_sigma = sum_{pi in P_sigma} mu_sigma(0,pi) F_sigma(pi).
```
For each fixed graph the sum of its weights over refinements of its true-twin equivalence is exactly the bottom-partition indicator. Burnside therefore gives the desired unlabelled count
```
U_n = sum_{lambda partition n} G_{sigma_lambda}/z_lambda,
z_lambda = product_j j^(m_j) m_j!.
```
This does not require enumerating all labelled graphs. The invariant partition poset, rather than the full partition lattice with its ordinary factorial weights, is the correct inversion after fixing a permutation. Either full-lattice inversion with the constraints closed under sigma or this smaller lattice works; using full-lattice weights on only invariant partitions generally does not.

## Exact replay
Enumerate one representative of each permutation cycle type, all invariant set partitions, and all sigma-fixed undirected graphs via edge orbit masks. For every stable-partition record compare the fixed lift formula to the actual number containing the block cliques as true twins. Also compare the Möbius sum to direct enumeration of fixed true-twin-free graphs. Through n=6 the 547 partition records and every cycle type agree. Labelled counts: 1,1,1,4,28,508 for n=1..6. Unlabelled: 1,1,1,2,3,8.

## Potential signed refinement
For a fixed permutation, the reversal parity on the physical edges is a linear functional of the free contact bits plus a constant from forced cliques. In the consistent affine system above its signed sum is either 0 (the functional is nonzero on the homogeneous kernel) or +/-F_sigma(pi). Thus invariant-partition inversion can retain a signed Burnside read as well, by testing a row-span membership instead of guessing from block parity. This is not yet the classification of the entire Royle complement.

Archive lenses: [binary cut charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec).
