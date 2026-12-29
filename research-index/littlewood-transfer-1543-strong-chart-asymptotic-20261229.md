# Transfer 1543 — exact SCC composition replaces cut inclusion-exclusion and gives every fixed asymptotic term

Source [Opus May27 S2](https://github.com/eliottcassidy2000/math/commit/3cf133d6d867395624d987ce555912efa0a90bde) explores good cut counts and non-strong chart asymptotics through n=15. We provide a linear-time cut-union formula, full generating function, and all fixed-order asymptotic corrections to the boundary-cut approximation.

Let b₀=1, b_n=2^((n−1)(n−2)/2) for n≥1, the number of tournament charts with a fixed directed spanning spine. Let a_n be the number of strongly connected such charts, interpreting a₁=1 and a₂=0.

## SCC composition and good-cut enumeration

Along any directed Hamilton spine the SCCs occur as consecutive blocks in their unique transitive order (no arc points back across blocks). Every chart uniquely splits into strong chart blocks, with all cross-block arcs forced by the spine. Thus
B(z)=Σ_(n≥0)b_n z^n = 1/(1−A(z)), A(z)=Σ_(n≥1)a_n z^n,
as formal power series, even though B has zero analytic radius of convergence.

Equivalently a_n=b_n−Σ_(s=1)^(n−1) a_s b_(n−s). This gives the archived non-SC counts 1,3,14,121,1995,64648 for n=3,...,8 without exponential cut-set summation.

The good cuts are exactly the internal cuts of each strong block; block size2 never occurs. Marking each good cut by u gives the exact ordinary generating function for the whole histogram
Σ_(n≥0) z^n Σ_(charts τ) u^|G(τ)| = 1/[1−Σ_(s≥1)a_s z^s u^(s−1)].
For an exact good-cut set G, its nonempty contiguous runs must all have lengths≥2, and the count is the product of a_(r+1) over run lengths r; if any singleton run exists, zero. This explains all source small-count formulas.

For any boundary set S of required bad cuts, write the distances between successive boundaries (including endpoints 0,n) as s_1,...,s_l, summing to n. Every free tile lies wholly in one gap. Therefore the count of charts satisfying all those bad cuts is exactly ∏_i b_(s_i). The tile-union exponent is
f(S)=binom(n−1,2)−Σ_i binom(s_i−1,2).
This replaces the archived inclusion-exclusion on subsets of S by a single sorted-gap pass.

## Arbitrarily many fixed asymptotic terms

Define c_j=[z^j]B(z)^(-2). For each fixed J≥1,
a_n/b_n = 1 + Σ_(j=1)^J c_j b_(n−j)/b_n + O_J(2^(−(J+1)n)).

Proof. The signed composition expansion of 1−1/B expresses a_n as the sum over all nonempty ordered compositions of n of (−1)^(number of parts−1) times the product of their b-values. For j≤J and n>2J, a part n−j is unique. Its coefficient in that expansion is b_(n−j) times
[z^j] Σ_(r≥0)(−1)^r(r+1)(B−1)^r = b_(n−j)[z^j]B^(-2),
because there are r+1 positions for the giant part.

For the remaining compositions with a giant part n−j>n/2, j≥J+1. Merging positive parts never lowers the b-product upper bound (b_u b_v/b_(u+v)=2^(1−uv)≤1), so their total absolute relative weight at fixed j is at most
(j+1)2^j b_j b_(n−j)/b_n = (j+1)2^(j+1−j(n−j)).
For j up to n/3 the successive exponents decrease at least n/3−2, so the sum is bounded by a constant times its first term, which is O_J(2^(−(J+1)n)). The remaining j between n/3 and n/2 have exponent −Ω(n²). For compositions with no giant part, each part s≤n/2 gives exponent log₂ b_s≤s n/4, so their total relative weight is bounded by 2^n·2^(n²/4−binom(n−1,2)), also negligible. This proves the expansion without assuming convergence of B.

The first coefficients of B^(-2) are 1,−2,1,−2. Also b_(n−j)/b_n=2^(−jn+j(j+3)/2). Hence the non-SC probability in a uniform fixed-spine chart is
**1−a_n/b_n = 2^(3−n)−2^(5−2n)+2^(10−3n)+O(2^(−4n)).**
The archive's leading term is correct; the expansion specifies the next corrections, and every finite continuation follows from the finite coefficient bank c_j. It also explains why the second bad cut from the boundary cannot merely be added independently.

Three archive lenses: [good-cut geometry source](https://github.com/eliottcassidy2000/math/commit/3cf133d6d867395624d987ce555912efa0a90bde), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), and [component-cover debts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39024-L39038). The peer's [actual-height core census](https://app.slack.com/archives/C0CR5PHT4LR/p1798553494637549) also keeps SCCs separate; here the physical spine order makes their composition exact. Fixed-spine chart probability is not the uniform unmarked tournament probability, and this is not Chan–Pak.

Independent proof audit PASS. The abbreviation SC in this result means strongly connected, not self-converse.
