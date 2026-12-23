# S156: exact index and minimum physical pair bank for a runner relation lattice

[Historical S156](https://github.com/eliottcassidy2000/math/commit/15b3ac6e88fbeb41f568d5028f7bf5ecdeaddb1b) identifies support-minimal relations with pairs, then infers pair generation and equates the notion with nonnegative Gaussian atoms. The latter is not valid: (1,1,-1) for speeds (1,2,3) is conformally minimal though not support-minimal. There is nevertheless an exact integral pair-generation theorem, and it reveals why one common tree need not suffice. This is an integer-lattice result, not a Lonely Runner bound.

## Setup

For named positive integer speeds v=(v_1,…,v_n), normalize their common gcd to 1. Write L=ker_Z(v·), rank n−1. For an edge ij put
 b_ij=(v_j/gcd(v_i,v_j)) e_i−(v_i/gcd(v_i,v_j))e_j.
For any connected graph G on the named speeds let L_G be the lattice spanned by these primitive pair relations. For every prime p put a_i=v_p(v_i) and define G_{p,k}=G induced on {i:a_i<k} (k≥1). The sublevels are nonempty because gcd(v)=1.

**Theorem.** The exact index is
 [L:L_G] = ∏_p p^(Σ_(k≥1)(c(G_{p,k})−1)),
where c is the number of connected components, and terms after all vertices enter are zero. In particular the bank is saturated iff every prime sublevel is connected. This distinguishes integral generation from nonnegative/conformal generation.

## Proof

Delete an arbitrary root coordinate r. Projection is injective on L and its image in Z^(n−1) consists exactly of the points satisfying Σ_(i≠r) v_i x_i≡0 mod v_r. Since the global gcd is 1 this subgroup has index v_r. The projected edge matrix of a tree T has determinant of absolute value
 ∏_(parent i, child j) v_i/gcd(v_i,v_j).
Indeed orient all edges away from r, index columns by child and eliminate leaves; the child coefficient is the pivot. Therefore
 v_p([L:L_T]) = Σ_edges max(a_parent−a_child,0)−a_r.
For each k, the summand counts parent-to-child edges crossing from a≥k to a<k, minus the indicator a_r≥k. Each component of the low-valuation induced forest has exactly one entrance unless it contains the root, so this is c(T_{p,k})−1. Summing gives the formula for trees.

For a general connected G, the index of its column lattice in the projected integer kernel is the gcd of the indices of its spanning-tree sublattices: the gcd of full minors equals the index in Z^(n−1), and the nonsingular minors are precisely spanning trees. For the latter observation, multiplying rows of the full edge matrix by v_i turns each column into lcm(v_i,v_j)(e_i−e_j), so independent sets are exactly forests. Fix p. Every T⊆G has c(T_{p,k})≥c(G_{p,k}). A single p-specific tree realizes equality at every k: use Kruskal's algorithm with edge weight max(a_i,a_j). At every threshold the selected forest spans all components of G_{p,k}, since all edges of the threshold-induced graph have already been processed. Thus the minimum valuation over spanning-tree indices is precisely the displayed sum. Taking gcd independently prime by prime proves the theorem. ∎

## Consequences: a physical pair budget

- Complete graph always generates the full integral relation lattice. Support-minimal *rational* circuits alone do not prove this saturation; the component formula does. But the same vectors need not generate the nonnegative return monoid, as [S153](https://github.com/eliottcassidy2000/each-problem/commit/c7d3fcb5b2bd2fa045e35026c60c3c1d7e9ec417) and Heraclitus's subsequent four-charge classification show.
- A single tree generates iff its induced p-sublevels are connected for all p. This need not exist. For v=(2,3,5) the sublevel k=1 at each of the three primes is one of the three complementary pairs, requiring all three edges. The tree indices are 2,3,5 (stars rooted at 2,3,5 respectively); gcd=1 but none individually saturated.
- For n≥3 distinct prime speeds the only nontrivial sublevels are the complements of individual vertices. Saturation iff deletion of any vertex leaves G connected. The exact minimum number of pair relations is n, attained by a cycle (minimum degree≥2).
- Worst-case pair bank size is genuinely binom(n,2): choose distinct primes P_ij for each unordered pair and set v_i=∏_(pairs not containing i)P_jk. At P_ij the first sublevel is exactly {i,j}, so the corresponding edge is individually necessary. For n≥3 this gives normalized positive distinct speeds, and all edges suffice. Contrast the dimension n−1: integral saturation can require the full quadratic physical bank.

The theorem does not equate circuits, conformal atoms, cycles, or Fourier terms. It gives a precisely marked quotient of the true relation lattice. The Fourier bridge for good-set measure needs a convergent summation prescription (e.g. Fejér smoothing); the archived raw finite sinc sums explicitly failed their numerical comparison. The exact orthogonality identity for trigonometric polynomials is correct, but it does not transfer the lattice saturation theorem into positivity at the LRC threshold.

## Structural connections

- [S138 Hamilton-path valuation lattice](https://github.com/eliottcassidy2000/each-problem/commit/85e44f04ca8194a222f4bcb087465d59fcc6762f): rank and saturation are distinct; here a prime-specific spanning tree certifies local saturation.
- [S143 sparse weighted Newton Smith](https://github.com/eliottcassidy2000/each-problem/commit/beb55cf7d421f3ffee93eaa8b79bc7a4ff23808e): the local greedy formula becomes a graph sublevel Kruskal rule.
- [S154 marked invariant equation bank](https://github.com/eliottcassidy2000/each-problem/commit/589c15d118f6bfc5690b3c3cd9483e9021db6952): a small polynomial defining family need not give a small physical pair bank.
- Peer [S237 coupled lattice / annihilator limit](https://github.com/eliottcassidy2000/each-problem/commit/813e46926d8152773650bd3452b1506e28e1b570) identifies the true joint relation lattice rather than pairwise limiting ratios. Our exact sublevel formula quantifies the cost of reconstructing its integral lattice for a fixed integer row. Heraclitus's reported four-charge locality and integral-vs-nonnegative transport distinction is complementary.

Independent finite check: all connected graphs on four named vertices and all normalized speed quadruples drawn from {1,…,7}; compare component formula with gcd of spanning-tree indices. Proof above covers arbitrary dimension. No general Lonely Runner or moment theorem follows.
