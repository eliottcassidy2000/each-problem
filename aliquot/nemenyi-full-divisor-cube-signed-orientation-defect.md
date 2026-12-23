# Full divisor-cube symmetry defect: exact binomial obstruction beyond complementation

S66 [weighted divisor/F1 carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-root/DIVISOR_F1_BRIDGE.md) uses the complement involution on fourteen interior divisors of 210, whose minimum orientation defect is seven. The S65 extension [group-averaged defect](https://github.com/eliottcassidy2000/each-problem/blob/main/tournaments/nemenyi-simultaneous-group-averaged-orientation-defect.md) gives an exact simultaneous observer. Apply it to the full unweighted divisor-cube symmetry group, keeping the distinction between this combinatorial carrier and prime-weighted arithmetic.

## Theorem

Let N be squarefree with r>=2 distinct prime factors. The interior divisor vertices identify with nonempty proper subsets of [r], V=2^r-2. Let G=S_r×C2 act by coordinate permutations and simultaneous complementation (use its induced action even if it has a kernel). For a tournament on these V vertices, D_g is the disagreement count under g.

Write B=binom(2r,r), and b=binom(r,r/2) when r is even, b=0 otherwise. Then the exact minimum of E_G D_g(T) is

    (B - 2 - V/2 - b²/2)/2.

The minimum is attained by consistent orientation on every coherent pair orbit; on all twisted orbits orientations are arbitrary. Here the exact twisted-pair criterion for two distinct subset vertices A,B is

    |A|=|B| OR |A|+|B|=r.

### Proof of the twist criterion

A permutation alone interchanges A and B only if their sizes agree. Conversely, if sizes agree, the differences A\B and B\A have equal cardinality; pair them bijectively and swap those coordinates, fixing the intersection and exterior. This interchanges A and B.

A permutation followed by complement interchanges A and B only if their sizes sum to r. Conversely under this equality the intersection and the exterior [r]\(A union B) have equal cardinality. Swap those coordinates by any bijection, fixing the two difference regions. Following this permutation by complement maps A exactly to B and B exactly to A. Thus both directions hold.

The number of unordered pairs with equal sizes is sum_(k=1)^(r-1) binom(b_k,2), b_k=binom(r,k). The additional complementary-size pairs not already counted are sum_(k<r/2) b_k². Since sum b_k=V and sum b_k²=B-2 (Vandermonde's identity), the twisted-pair total is exactly

    T = (B-2-V)/2 + (B-2-b²)/2
      = B-2-V/2-b²/2.

The S65 group-averaged formula now gives minimum T/2. Alternatively the proof is directly that each twisted unordered pair disagrees for half of the transports, and each coherent orbit can be assigned a transport-invariant sign by choosing one reference orientation. Both bounds are attained simultaneously.

### Explicit minimum orientation without orbit enumeration

For any coherent pair the sizes are unequal and not complementary. Order the vertices first by the symmetric rank value rho(A)=abs(2|A|-r). This is invariant under both coordinate permutations and complement. Distinct rho values are exactly the condition that the sizes are neither equal nor complementary. Orient every such pair from lower rho to higher rho. Ties (twisted pairs) may be oriented arbitrarily; their averaged contribution cannot be lowered. This gives a direct arithmetic-free construction of a minimizing tournament.

For r=4 (N=210): V=14, B=70, b=6, and T=43. The minimum averaged defect is 43/2=21.5, versus defect 7 for the single complement involution under its own unaveraged definition. Of the 91 unordered pairs, 48 are coherent under the full action. The metric compares different observers; it is not a contradiction.

For all r tending to infinity, T=O(4^r/sqrt(r)) using the elementary central-binomial estimate B~4^r/sqrt(pi*r). Thus the minimum full-symmetry average as a fraction of all pair orientations tends to zero even as the exact no-defect condition remains impossible. The rank-shell ties, rather than the total number of prime factors alone, control this defect.

## Scope and cross-lenses

The construction works on the Boolean divisor interval, not on a general exponent box with unequal heights. In particular coordinate permutations usually change the actual divisor weights, so this is deliberately NOT the prime-weighted aliquot map or a proof about its fibers. It extends the archive's 14/15 boundary correction, the S65 signed-pair stabilizer law and the S58 coherent graph-orbit projection. The same numerical count 43 should not be equated with the order-five guard rank over F2 without a map; here it counts forced twisted unordered pairs exactly. No new all-order Hamilton-presentation count gap or arithmetic Frobenius assertion follows.
