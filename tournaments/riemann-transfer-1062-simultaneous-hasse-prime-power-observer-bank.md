# Transfer 1062 — simultaneous Hasse deletion budgets, exact prime-power observer bank

Source record dated-automata_arithmetic_geometry_session_20261019, frozen math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470. Personally read the four files in the [dated session directory](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/automata_arithmetic_geometry_session_20261019): SESSION_MAP, INTEGRAL_LIFTING_CONNECTIONS, SYNTHESIS_REVIEW, PUBLICATION_LEDGER. The source distinguishes supported ternary norm torsion, boundary restriction, scalar Frobenius and tournament deletion. Its integral lifting beta detects exactly first-level Smith obstructions; no physical nonlinear transfer is automatic. Also read the actual [PADDING_FROBENIUS_PROOF, sections 1–7](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_hasse_frobenius_20261019/PADDING_FROBENIUS_PROOF.md), especially (22)–(26). The present extension uses its proved integral basis, not only the mod-p digit law.

## Exact simultaneous observer

Let C_n be integer-valued functions on n-vertex tournament isomorphism classes, t_n its rank, and k_r=t_r−t_(r−1), t_(-1)=0. D_m is the source's unordered subset-deletion map from C_n to C_(n+m); the canonical divided-power basis is D_(n−r)K_r, where K_r is the source-free primitive lattice. Define a named multi-read J_S f=(D_m f)_(m in S) with direct-sum target for a finite nonempty set of positive integers S. On each primitive coordinate of height a=n−r, the column in the target block is
    (binom(a+m,m))_(m in S).
Distinct primitive coordinates have disjoint target blocks in integral bases. Thus J_S is injective and its cokernel is free of rank sum_(m in S)t_(n+m)−t_n, plus cyclic factors Z/g_S(a) repeated k_r times, where
    g_S(a)=gcd_(m in S) binom(a+m,m).
This diagonalization is integral: Bezout row operations send each column to its positive gcd followed by zeroes. In particular it describes the exact common modular kernel, not the sum of separate kernel ranks.

## Full budget and universal compression

For all a>=0, M>=1, put L_M=lcm(1,...,M). Then
    g_[1,M](a) = (a+1)/gcd(a+1,L_M).
Moreover the entire prefix of M reads can be replaced, with exactly the same gcd on every primitive column, by the set
    P_M={1} union {p^j <= M: p prime, j>=1}.
It is the UNIQUE inclusion-minimal subbank of the prefix preserving these gcds simultaneously for all n.

Proof: for each prime p let t=v_p(a+1) and b=floor(log_p M). The identity
    m binom(a+m,m)=(a+1) binom(a+m,m−1)
gives v_p of every coefficient at least max(0,t−b). If t=0, use m=1. If t>0, take m=p^min(t,b), treating p^0=1. The least t base-p digits of a are p−1, while its digit t is at most p−2. Adding p^j for j<t produces exactly t−j carries, stopping at digit t. Adding p^t produces zero carries. Kummer's formula, or the factorial digit count from source (25), gives equality. Thus the gcd valuation is (t−b)_+, proving the formula and sufficiency of P_M over Z, not merely mod p.

Necessity: fix any s=p^j in P_M (for s=1 choose p=2,j=0). Choose L with p^L>M and a=p^L−1−s. Its first L base-p digits are all p−1 except digit j, which is p−2. For any 1<=m<=M, the sum a+m is carry-free exactly for m=s. Therefore omitting s makes every retained coefficient divisible by p while the full prefix gcd is a p-unit. This is a genuine tournament primitive witness: take n=a and the constant function from the empty core K_0. Every such s is indispensable if the bank must work at all orders. Combined with sufficiency, no composite non-prime-power index is necessary. (The count of reads is 1 plus the number of prime powers 2..M, not a claim of optimality among arbitrary new linear measurements.)

## Lifting and saturation consequences

For prime p and e>=1, let beta_p=floor(log_p M). A nonzero mod-p primitive coordinate at height a can be lifted to a common J_P_M-kernel mod p^e iff p^(e+beta_p) divides a+1. A mixed mod-p class lifts iff every nonzero primitive coordinate satisfies this condition. This follows in Smith coordinates from the gcd valuation; it is the source's first-lifting beta test extended to all precisions and all prefix observers. Over Z/p^e the exact kernel cardinality is
    p^[sum_r k_r min(e,(v_p(n−r+1)−beta_p)_+)].
The p^e-visible coordinate fraction should not be conflated with a physical stochastic density.

For fixed n the smallest M making the image of J_[1,M] saturated is the maximum prime power dividing any n−r+1 with k_r>0 (take 1 for an empty list). For n>=3 source-free tournaments exist at every r>=3 (start with a directed triple and add universal sinks); K_1=K_2=0. Hence these integers are precisely 1,...,n−2 and n+1, including harmless 1. The uniform sufficient budget n+1 can be lowered whenever those entries contain no larger prime power. This is an exact reconstruction threshold for integer tournament statistics, not reconstruction of tournaments from their proper vertex-deletion decks.

## Exact finite controls

Python integer gcd/binomial replay over a=0..250 and M=1..100: 25,100 prefix equalities, each independently checked against the prime-power-only gcd. For each M=1..100 and each s in P_M: 2,260 hostile witnesses checked by literal binomial residues, each giving exactly one unit coefficient s. Reproduce by accumulating g=gcd(g,comb(a+M,M)) and L_M=lcm(L_(M−1),M), alongside the sparse gcd, then for each witness use the least p^L>M and enumerate all m<=M. These are controls of the proved elementary identities, not a census of all tournament matrices.

## Three cross-archive lenses and peer link

* [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) considers positive counter-only mixtures on a Pascal graph. Our Pascal coordinate is instead a literal integral module: the carry age is exactly priced by the observation budget.
* [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates two named polynomial degrees. Here the exact integer Bezout combination must preserve every prime support, not just rational rank.
* [Bonferroni origin-atom guardrail](https://github.com/eliottcassidy2000/math/commit/1698012dfa0c2e26aa48696c1494509611b69d3d) retains factorial moments in signed atom differences. The present result gives an exact all-prime observer bank in the divided-power model rather than an L1 cost bound. [Sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md) likewise distinguishes a sparse marked set from unrestricted coverage; that geometric jump argument is not used in the proof.
* Nemenyi's simultaneous-extremal Chebyshev rounding result distinguishes prime and power-of-two ranks via cyclotomic relations. Here the precise sparse bank is all prime powers; necessity is a single missing base-p digit. Hardy's fixed-mean hidden-atom refinement additionally shows physical constraints can make an abstract observer bound stricter. We preserve that distinction: no physical LRC sector carrier, Collatz convergence, Gilbreath or rational cycle conjecture follows.

Next test: subject to a cost per deletion size, can a non-prefix bank achieve the same gcd on a FIXED n at lower total cost? The exact condition is a finite simultaneous prime-wise set-cover of primitive heights, with the literal carry levels as constraints. The all-order necessity theorem does not make the fixed-n optimization trivial.
