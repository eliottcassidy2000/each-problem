# S20bv: closed Burnside formula for the flip multigraph edge orbits

Chronological source [S20bv](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0): read complete 225-line orbit decomposition script, 100-line edge Burnside script, output, original and duplicate broadcasts. Source correctly distinguishes Aut-arc orbits, cross-orbits and distinct quotient neighbors; it leaves Burnside enumeration as brute force. We now obtain a partition-sum formula at all orders. This is the multigraph edge-orbit count, NOT the ordinary quotient edge count, whose typical-degree asymptotic is in [S20bu](https://github.com/eliottcassidy2000/each-problem/commit/3e59b22a49b732dd6584ca17b6e1c96825c625a4).

Let M=binom(n,2), and for a permutation cycle type λ=(λ₁,...,λ_l), f=m₁ the number of fixed vertices, z_λ=∏_{j≥1} j^(m_j)m_j!. The number of unordered pair-coordinate orbits is
 o(λ)=Σ_i floor(λ_i/2)+Σ_{i<j}gcd(λ_i,λ_j).
Indeed pairs within one vertex cycle are grouped by cyclic distance (1..floor(λ_i/2)), while between cycles the simultaneous translate has gcd-many orbits. A signed orientation twist arises *exactly* in the antipodal orbit of each even vertex cycle: rotating by half the cycle exchanges the pair's endpoints. All other pair-coordinate orbits preserve orientation after one full period.

A cube edge is determined by its free coordinate e and the fixed values on all other coordinates. A permutation fixes this unordered edge iff it fixes e as an unordered pair, and the prescribed orientation bits on all other coordinate orbits are consistent. Thus every twisted pair orbit must be removed as the one free coordinate. There are precisely two possibilities:
1. all vertex cycles odd. The free coordinate must be a pair of fixed vertices, giving binom(f,2) choices; every remaining coordinate orbit supplies one bit. Fixed edges = binom(f,2)·2^(o−1). Each such permutation fixes the two cube endpoints separately.
2. exactly one even cycle, of length two, all others odd. Its twisted coordinate is a fixed unordered pair; this is the only eligible free coordinate. Fixed edges = 2^(o−1). This permutation exchanges the two endpoints, so these fixed edges are all loops in the orbit quotient.
If an even vertex cycle has length≥4, its antipodal orbit has length≥2 and cannot be the free coordinate. If two even cycles exist, at least one twisted orbit survives. All remaining permutations fix no cube edge.

Consequently the exact number of unordered edge orbits is
 E_orb(n) = Σ_{λ all odd} [binom(m₁,2) 2^(o(λ)−1)/z_λ]
           + Σ_{λ exactly one 2 and all other parts odd} [2^(o(λ)−1)/z_λ].
No graph canonicalization, tournament enumeration or path count is needed to evaluate this integer. The two terms distinguish permutations individually pointwise or setwise fixing the cube edge, not two disjoint sets of graph edge orbits.

Values for n=2..12 are
 1, 3, 10, 50, 376, 4604, 95664, 3450728, 219392960, 24886036784, 5089563495808.
For n=2..5 these were independently checked by explicit enumeration of every labeled cube edge under each permutation. At n5 in particular the orbit count50 exceeds the ordinary quotient count30, so the source's deliberate distinction remains essential.

## Exact first corrections

Identity contribution M·2^(M−1)/n!. A single transposition has deficit M−o=n−2, giving relative term 2^(2−n). A single 3-cycle (all other vertices fixed) has deficit 2(n−2), and there are 2 binom(n,3) such permutations. Its fixed-coordinate count binom(n−3,2) gives relative contribution 2 binom(n,3) binom(n−3,2)/M ·2^(−2(n−2)). No support sizes 1 or 4 are eligible. For support size s, pair orbit deficit is ≥s(2n−s−2)/4; count at most n^s permutations. At s=5 this gives O(n^5 2^(−5n/2+O(1))) relative to identity (the eligible free coordinate factor is ≤M). At 6≤s≤n/2, deficit≥s(3n/8−1/2), so summing geometric gives O(n^6 2^(−9n/4+O(1))); for s>n/2 the quadratic deficit dominates n!. Thus
 E_orb(n) / [M2^(M−1)/n!]
 = 1+2^(2−n)+[2 binom(n,3) binom(n−3,2)/M]2^(−2(n−2))+O(n^6 2^(−9n/4)).
This is an asymptotic for Burnside **edge orbits**, not for the number of distinct adjacent classes: loops and parallel edge-orbits may occur even at rigid vertices. The next task is extracting their leading deficit with the nearest-relabelling structure.

Three roots: [S20bu exact typical cube radius](https://github.com/eliottcassidy2000/each-problem/commit/3e59b22a49b732dd6584ca17b6e1c96825c625a4), [S20bq signed Burnside sector](https://github.com/eliottcassidy2000/each-problem/commit/38ad2fac6e792cdb29b5558f4def46ed9e0f8ab3), and [S20br even-cycle fugacity](https://github.com/eliottcassidy2000/each-problem/commit/4c38c5a3638f8677865fb175a3fd5c6858642b27). These distinguish orbit-level twist from a scalar count. Peer [order-ten GS transporter census](https://github.com/eliottcassidy2000/each-problem/commit/05e60288fa7485f8693c1f32c54ccc3e3a36fd71) also keeps named permutations before quotienting, which motivates the exact twist test here.
