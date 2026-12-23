# Primitive Fourier fibers: two distinct primes have exclusive row/column ambiguity

Archive 5905. [Source primitive tournament Moore holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primitive_tournament_moore_holonomy_20261208/README.md) proves the p² primitive-frequency fiber: uniform opposite residue classes may flip, while the coarse Fourier modes read the missing orientation. Extend this exactly to squarefree pq, and to every p-power precision. The distinction between a named frequency and an unindexed spectrum is essential.

## 1. Two different primes: no mixed row AND column change

Write the cyclic group of order pq (distinct odd primes) as F_p×F_q by CRT. Let s(i,j)∈{±1} away from (0,0), zero at the origin, s(−i,−j)=−s(i,j), be a skew Cayley orientation. Read all indexed Fourier coefficients at characters nontrivial in both coordinates (the primitive-order pq frequencies). This is equivalently one primitive pq coefficient over the rationals by Galois conjugacy.

**Theorem.** If two skew signs s,s' agree on that read, their difference divided by2 is EITHER purely a row offset OR purely a column offset. In the first case, they differ only by flipping any collection of uniform nonzero opposite row pairs; in the second, only uniform nonzero opposite column pairs. A fiber has at most one nontrivial type, never both. Its size is precisely 2^u, where u counts the uniform opposite pairs in its active type.

Proof. The mixed Fourier kernel on functions on the product consists of sums of a row function and a column function, because the omitted frequencies have one trivial coordinate. Equivalently all contrasts Δ(i,j)−Δ(i,0)−Δ(0,j)+Δ(0,0)=0. For Δ=(s'−s)/2, set r_i=Δ(i,0),c_j=Δ(0,j); they are integral in {−1,0,1}, skew, zero at0. Thus Δ(i,j)=r_i+c_j. If both are nonzero somewhere, skew gives i,j with r_i=c_j=1, violating Δ∈{−1,0,1}. In a pure-row difference, flipping one row must flip every entry of that row, possible precisely when it is uniform; skew forces its opposite row to flip too. Same for columns. If a single board admits both types of flips, comparing the two modified boards gives a difference nonzero in both row and column, already excluded. Hence the two nontrivial fiber types are disjoint.

This is more rigid than an arbitrary binary rectangular matrix with the same mixed contrasts: its skew-origin constraint forbids a mixed carry.

## 2. Exact fiber distribution and optimal observer

Let r=(p−1)/2, s=(q−1)/2, total boards 2^((pq−1)/2). For u≥1 the number of fibers of size 2^u of row type is
```
C(r,u) (2^q−2)^(r−u) 2^s;
```
of column type swap p,q and r,s. Indeed choose which row pairs are uniform, select arbitrary nonuniform q-bit patterns for remaining row pairs, select the skew zero row's s bits; uniform row signs are precisely the fiber choices and need not be counted twice. Subtract the weighted sizes of both nontrivial distributions from the total boards to get singleton count. Maximum ambiguity is 2^max(r,s), attained by all nonzero rows (or columns) uniform.

Given the primitive reading, TWO extra fixed lower-frequency reads, of orders p and q, recover every board. A single nonzero coefficient of order p resolves every pure-row fiber: the row-offset vector's zero at index0 and degree<p imply a nonzero cyclotomic evaluation, since the only rational polynomial of degree≤p−1 vanishing at a primitive p-th root is a multiple of 1+z+...+z^(p−1). It reads no pure-column differences. Analogous for order q. Both types exist (take uniform nonzero rows or columns). Thus two are necessary among fixed indexed additional Fourier probes. **One adaptive additional read suffices and is necessary in the worst case**: the primitive fiber itself determines its sole possible nontrivial type; select the appropriate order, or no read if singleton. This is a conditional information result, not an efficient algorithm for finding the fiber.

Exact replay: use the mixed contrast signature s(i,j)−s(i,0)−s(0,j) for i,j nonzero to group every labeled skew list.
- pq=15:128 boards, 94 fibers: 64 singleton,28 double,2 quadruple.
- pq=21:1024 boards, 678 fibers: 416 singleton,224 double,36 quadruple,2 octuple.
- pq=35:131072 boards,117124 fibers:103936 singleton,12816 double,368 quadruple,4 octuple.
All 132224 skew lists enumerated and every histogram agrees.

## 3. Every prime-power depth: the hidden tower is genuine
For N=p^a, a≥2, primitive coefficients agree precisely when the difference polynomial is a multiple of Φ_N=Σ_{j=0}^{p−1}z^{j p^(a−1)}. By degree restriction the difference is constant on residues mod p^(a−1); the zero residue cannot change, and opposite uniform nonzero classes may flip independently. Thus the source's fiber law extends with r=(p^(a−1)−1)/2 class pairs, p-bit rows and (p−1)/2 arbitrary skew bits at residue0. The number of size-2^u fibers is exactly C(r,u)(2^p−2)^(r−u)·2^((p−1)/2) for every u≥0.

One indexed read at each of the lower orders p,p²,...,p^(a−1) recovers the whole list by all Fourier modes and conjugacy. Each lower band is necessary, even adaptively in the worst case. For each j=1,...,a−1, define an odd ± indicator δ_j on the residues ±p^(j−1) mod p^j (positive at first, negative at second), and repeat it periodically to length N. It has Fourier support only at exact order p^j: periodicity kills higher orders, cancellation in each residue mod p^(j−1) kills lower orders. Their supports are disjoint by the p-adic valuation of the index. Choose one skew sign list agreeing with every δ_j on its support; then independently flip those supports. This supplies 2^(a−1) boards with the identical primitive reading and each lower frequency band reading only its one independent bit. The worst additional adaptive budget is exactly a−1 indexed lower-order probes, not one integral trace across the whole tower.

## 4. The rooted Moore implication is limited, but exact
The source's Moore leaf matchings are isometries on zero-sum leaves, not all-ones blocks. The construction here identifies which cyclic sign matrices can hide an entire row or column direction in primitive frequencies. It does not allow removal of a noncommuting matching from a hypothetical degree57 transport. The next graph-geometric test is to require the same primitive-frequency kernel in the *actual* matching holonomy, rather than transferring only the cyclic address count.

[Higher overlap homology](../absolute-shtuka/hadamard-archive-5903-higher-integral-overlap-homology.md) separates scalar product gluing from actual evaluation circuits; [quartic Smith tournament](../tournament-structure/hadamard-archive-5902-quartic-tournament-smith-spectrum.md) splits real frequency decay from integral torsion; [optimal noisy apex bank](../dirichlet-grh/hadamard-archive-5901-optimal-noisy-binary-apex-bank.md) retains actual binary reads rather than generic linear measurements. Riemann S243 has the analogous fixed-versus-adaptive reading gain in torsion autocorrelation bins: here the pure-row/column type is proved at every pq, not inferred from a small census. Littlewood S173's six-state group action warns that a shared scalar orbit size cannot identify the full automorphism structure. No claim of unrestricted tournament reconstruction or Moore57 existence.
