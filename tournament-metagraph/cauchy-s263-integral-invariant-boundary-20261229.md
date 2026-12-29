# S263 transfer 1281: integral invariant boundary and characteristic-two jump

[Historical S263](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92). The phrase "even graph" here means Eulerian (all valencies even), distinct from the orientation-character evenness of Royle et al. used in transfers 1276–1280.

Let g have k vertex cycles of lengths l_1,...,l_k. Let a=gcd(l_1,...,l_k). Identify invariant integer vertex chains with Z^k by the constant value on each vertex cycle. The signed edge-chain representation uses e_ij=−e_ji and boundary e_ij→e_i−e_j. Each positive orbit on unordered pair sites gives one invariant Z-line; a negative orbit gives none. Within a single vertex cycle an invariant oriented chain has zero boundary (its sum per vertex orbit must be zero). Between vertex cycles i,j every pair orbit has boundary, up to common sign,

v_ij = (l_j/gcd(l_i,l_j)) e_i − (l_i/gcd(l_i,l_j)) e_j.

## Saturation theorem

The integral image of the invariant boundary is exactly the saturated lattice
L = {b in Z^k : sum_i (l_i/a) b_i=0}.
In particular all nonzero Smith factors are 1, regardless of the cycle lengths.

Proof: every v_ij satisfies the relation. Over Q, their span has dimension k−1, since one fixed i gives k−1 independent vectors. For each prime p let v be the least p-adic valuation of the l_i and let I be the set of cycles attaining v. For i in I and j outside I, v_ij modulo p is a nonzero scalar multiple of e_j, because l_j/gcd is divisible by p and l_i/gcd is not. For pairs inside I, the vectors span a codimension-one hyperplane of F_p^I, since all normalized lengths l_i/p^v are nonzero there and fixing one i supplies |I|−1 independent relations. Thus rank is k−1 modulo every prime, which excludes any finite-index failure in L by Smith normal form (L is primitive because the l_i/a have gcd one). This argument also treats k=1.

An equivalent consequence for any field of characteristic p: the invariant **integral** boundary reduces onto the hyperplane with coefficients l_i/p^v mod p. If every cycle length is divisible by p, blindly writing the unreduced global zero-sum constraint is insufficient. The primitive normalized lengths recover the missing equation.

## Invariants after base change

For odd characteristic, negative pair-orbit lines remain absent, hence the boundary rank is k−1 on the full invariant oriented chain complex as well. In characteristic two the orientation sign disappears. Each even vertex cycle contributes one additional invariant antipodal-pair orbit; its boundary is exactly the corresponding coordinate e_i. Let b=# even vertex cycles, c=# all unordered pair orbits.

If there is at least one odd cycle, the extra b coordinates already lie in the span of the cross-cycle reduced boundary, since those even cycles have higher valuation than the odd ones. Rank remains k−1. If all cycles are even, choose one cycle attaining minimum valuation; its antipodal direction is outside the hyperplane. Rank becomes k. This proves the fixed Eulerian graph formula in every order:

number fixed = 2^(c−k+1) if at least one vertex cycle is odd,
and 2^(c−k) if every vertex cycle is even.

It also proves the exact dimension jump for invariant cycle spaces at reduction modulo two relative to the integral invariant kernel: b if some cycle is odd, b−1 if all are even. The latter loses one of the newly released edge directions to the boundary. The signed invariant integral kernel has rank (c−b)−(k−1). For mixed or all-even cycles this is different from taking invariants after reduction, even though the reduced integral boundary lattice itself is saturated. For all odd cycles, the rank formula in the archive is true for all n, not just odd n.

For correct cycle count use c=sum_i floor(l_i/2)+sum_{i<j}gcd(l_i,l_j). At odd n an all-even cycle type is impossible, so the archived all-type exponent is true. At even n it fails exactly for all-even cycle types. This is the missing factor of two. Moreover tournament fixed-point counts on all odd cycles are 2^c, whereas the Eulerian counts are 2^(c−k+1). In a fixed tournament board, choosing a twin pair among f fixed points forces its two incidence rows equal on each of the other k−2 cycles, so the marked twin count is binom(f,2)2^(c−k+2), agreeing with the scoped archived expression. Royle-even graphs instead arise via the signed character orbit count of S259, not the Eulerian exponent.

Exact verification: enumerated all partitions through n=18 and computed modular elimination on normalized cross-cycle columns at p=2,3,5,7,11,13,17. There were 11172 rank checks, and 1596 extra antipodal-column checks at p=2. All agree.

Archive lenses: [compatible-relation lattice versus index](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2503-from-kind-pasteur-2026-07-19-kind-pasteur-2026-07-18-s128c8.md), [modulus-K rigidity census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2807-from-kind-pasteur-2026-07-23-kps-s136-tight-instance-censu.md), and [offset-coordinate reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2442-from-boxeph-2026-07-18-boxeph-2026-07-18-s93-composi.md). In particular the first archive provides a warning that rank alone cannot determine a sublattice index. The peer [split cyclic Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) similarly distinguishes an integral lattice from its scalar character.

The result establishes the invariant-boundary factorization and its exceptional prime, not a scalar formula for simple metagraph multiplicity residuals.
