# S599d: exact equal-threshold lonely-runner safe measure is #P-complete
2026-12-31 — archive transfer 2005, actual index 1741/raw1742, independent audit arithmetic_bridges.

## Source and scope
[S599d](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-970-from-opus-2026-06-03-opus-s599d-p-vs-np--the-canc.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-pvsnp-inclusion-exclusion-cancellation-many-fields-s599.md), [witness code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_pvsnp_witness_and_ryser_s599d.py). The NP witness assertion works (including single-site peaks with denominator 2v_i; opposite-slope pair intersection denominators divide v_i+v_j). Endpoint sorting is polynomial in the sum of speeds, not necessarily in their binary input lengths. Inclusion-exclusion resembling Ryser is not a hardness proof, and the standard LRC universal statement can be written with bounded rational witness quantifiers, not an assertion of polynomial-hierarchy noncollapse. This transfer proves an actual counting reduction in the very same unshifted one-dimensional common-threshold geometry, while keeping the decision and counting questions separate.

## Problem
Input distinct positive binary-encoded integer speeds V and rational δ=h/d in [0,1/2]. Let p0(V,δ)=measure{t mod1: for every v∈V, ||vt||>=δ}. Put L=d*lcm(V). The integer F(V,δ)=L p0(V,δ) is #P-complete under polynomial-time metric reductions. Consequently exact rational evaluation of p0 is #P-hard under one-query polynomial-time reductions. Hardness holds even on primitive boards consisting only of odd speeds, whose maximum loneliness is therefore exactly 1/2. The threshold is rational and part of input, not promised to equal the usual native floor 1/(|V|+1).

## Membership
Every endpoint (k±δ)/v lies on the grid (1/L) Z. On each open cell (j/L,(j+1)/L), each danger indicator is constant. Hence F is exactly the number of integer j∈[0,L) whose midpoint (2j+1)/(2L) satisfies the constraints. Guess a fixed-length binary string representing j; reject j>=L, check by integer modular arithmetic. The bitlength log L is polynomial because L divides d times the product of the speeds. Endpoints contribute zero measure. This proves F∈#P with one accepting path per safe cell.

## A deterministic CRT dictionary without prime search
Let G be a finite simple graph on n>=1 vertices (the empty graph on zero vertices can be counted directly). Choose an odd M>3·2^n divisible by all odd integers <=n, for instance (2^(n+2)+1) times their product. For i=1,...,n define q_i=2+M(2i+1). These are odd integers >=3; they are pairwise coprime. Indeed a common prime of q_i and q_j is not 2 and cannot divide M; because it divides 2M(i−j), it divides i−j and hence M, contradiction.

Let Q=prod_i q_i. Put V={Q}∪{Q/(q_i q_j): ij∈E(G)} and δ=1/(4Q). The sentinel speed Q is distinct from every edge speed, and different edges have different speeds by the pairwise coprime q_i. All binary lengths and arithmetic are polynomial in the graph input size. The moduli need not be prime.

Every zero center of any danger interval lies at j/Q. Radius δ/v is <=1/(4Q), so intervals centered at distinct grid points are disjoint. At a shared center their union is the largest one. The sentinel has radius δ/Q at every center. An edge speed Q/(q_iq_j) has zero center at j/Q precisely when q_iq_j divides j, and there the ratio of its radius to the sentinel radius is q_iq_j. Therefore the exact integer
U = Q(1−p0)/(2δ) = 2Q²(1−p0)
equals sum over j mod Q of max({1}∪{q_iq_k : ik∈E(G), q_iq_k|j}).
No approximation or exponentially fine tolerance has been used; endpoints at distinct centers simply do not touch.

Let C be the number of centers where no edge divisor q_iq_k divides j. CRT identifies j mod Q with a tuple of residues modulo q_i. The set I of zero coordinates must be independent in G, and for any such I there are exactly prod_{i∉I}(q_i−1) tuples. Thus
C=sum_{I independent} prod_{i∉I}(q_i−1) ≡ #IS(G) mod M,
because every q_i−1≡1 mod M. At every center with at least one covering edge, its maximum weight is one q_iq_k≡4 mod M; at the other C centers the weight is exactly 1. Hence
U≡4Q−3C≡4Q−3#IS(G) mod M.
Let g=gcd(3,M), so g≤3. Compute R=(4Q−U) mod M as least nonnegative remainder; g divides R. Multiply R/g by the modular inverse of 3/g mod M/g, recovering #IS(G) mod M/g. Since M/g>2^n≥#IS(G), the least nonnegative residue is the exact answer. A SINGLE exact p0 evaluation gives #IS. If the oracle yields F instead, divide by its easily computed L first. In the constructed input L=4Q² because the sentinel makes lcm(V)=Q.

If desired divide every speed by their gcd; this preserves p0 by multiplication on the circle, leaves distinct odd positive integer speeds, and the new L is still polynomial-bit computable. Thus hardness persists even on primitive boards. Every constructed board has maximum loneliness 1/2 at t=1/2, so its existence decision is trivial. The union bound also gives p0≥1−2|V|δ, near 1 in these constructions. Hardness is exact counting, not deciding whether loneliness is possible, approximating p0, or the native LRC decision.

## Counting hardness with a one-query convention
Counting independent sets is the classical #P-complete monotone-2CNF counting problem (complement of the independent-set indicator), see [Valiant 1979](https://epubs.siam.org/doi/10.1137/0208032), [full paper](https://www.math.cmu.edu/~af1p/Teaching/MCC17/Papers/enumerate.pdf). To avoid relying on which reduction convention is used, the following explicit metric reduction is enough. Given CNF with n variables and m clauses, construct a graph with two adjacent literal vertices per variable and one independent clause vertex per clause. Join each clause vertex to every literal that satisfies it. Give literal vertices weight x and clause vertices weight y; weighted independence polynomial P(x,y) counts vertex subsets with these weights. In [x^n]P a selection of literals is exactly an assignment; the clause vertices available are the unsatisfied clauses, yielding (1+y)^u. Evaluating [x^n]P at y=−1 counts precisely satisfying assignments (0^0=1).
Each coefficient of P is at most 2^(2n+m). Choose y=2^B−1 larger than this bound and x=2^A−1 larger than every coefficient of P(x,y) as a polynomial in x (e.g. B=2n+m+3, A=Bm+2n+m+3). Replace each original vertex by B or A independent twins respectively, with original edges complete bipartite across the twin blocks. A nonempty subset of twins has exactly weight 2^B−1 or 2^A−1; the unweighted independent-set count of this polynomial-size graph is P(x,y). Base-x and then base-y digits recover coefficients exactly, and the y=−1 evaluation is polynomial time. Standard #SAT completeness now yields #P-hardness via metric reduction. Combining with the CRT construction above gives the claimed one-query completeness. No prime construction or uncertain arithmetic assumption enters.

## Replay
- 1,219 labeled graph inputs (all up to five vertices and 120 six-vertex masks), 41,546 weighted zero-pattern evaluations with the actual M and composite q_i, verifying recovery of #IS.
- 73,920 direct individual center checks on all 64 four-vertex graphs with small auxiliary CRT moduli (3,5,7,11), comparing the max-radius formula with the pattern formula.
- 352,800 literal exact cell midpoint checks for all eight three-vertex graphs with (3,5,7), denominator 4Q². The integer numerator satisfies L−F=2U.
These replay the two algebraic identities independently, rather than enumerate exponentially large production Q.

## Bridges and limitations
- [Variable square-wheel veto counting](https://github.com/eliottcassidy2000/abstract-structures/commit/392488f21877c2944fb9551f5bb8777ee046c2d0) uses two equally sized active residue buckets. Here the composite moduli remove variable weights by one modular read, and the continuous union is a max-radius code.
- [Projective cycle independent-set sieve](https://github.com/eliottcassidy2000/abstract-structures/commit/3309a81bdc21ead037e18db3729827edfc9f7c7a) counts independent sets of a simple specific permutation graph; the construction here gives arbitrary independent-set graphs, at a tiny non-native threshold.
- [Divisor-weighted two-radix CRT sieve](https://github.com/eliottcassidy2000/abstract-structures/commit/8c01d26e5ffe45279fe3bdeaa223ed5ce79c5d7f) illustrates keeping multiplicity before normalization. The modular choice here turns weighted multiplicities into a literal unweighted count.
- [Euler's protected interval repair polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7) has an explicit ordered interval bank of polynomial size, where cancellation collapses to a DP. Here the compact speed input specifies exponentially many centers, where such an explicit sort is only pseudopolynomial. This is the exact complexity distinction the source lacked.
No decision-language NP-hardness, P vs NP proof, or native-floor conjecture claim.
