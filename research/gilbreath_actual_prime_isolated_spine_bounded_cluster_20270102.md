# Actual-prime Gilbreath isolated spikes with a bounded post-gap cluster

2027-01-02, Cauchy. This is a scoped unconditional consequence of Maynard's [Dense clusters of primes in subsets, Theorem 3.4](https://arxiv.org/pdf/1405.2593#page=3), actual statement and proof reduction read. It is not a proof or refutation of Gilbreath's left-wall conjecture.

## Theorem

For every fixed r≥1 there is a finite H=H(r), independent of L, such that for every positive L there are infinitely many blocks of actual consecutive primes whose half-gaps begin with g_0>L and continue with r positive half-gaps g_1,...,g_r≤H. In their absolute-difference triangle, all cells not touching g_0 are at most H, and each left-edge cell at depth j≤r satisfies g_0^(j)≥g_0−jH. If g_0>rH, the exact left-edge debt is

g_0^(j)=g_0−Σ_{i=0}^{j−1} g_1^(i),

where g_1^(i) denotes the first entry at depth i of the truncated tail (g_1,...,g_r). All comparisons on this left edge are strictly left-wins as long as g_0>(j+1)H.

## Actual-prime construction

Fix r and choose m=r+1; Maynard's Theorem 3.4 gives a fixed k depending on m (and e.g. ε=1/100). Take the admissible shifts h_i=i·k!, i=1,...,k, and let H_0=h_k. For a chosen integer L, pick distinct primes q_j>H_0+2L, j=1,...,2L. Let Q=∏q_j and solve A≡j mod q_j for each j by CRT, with 0≤A<Q. Put z=Qn+A.

For n sufficiently large each z−j is composite, because divisible by q_j and larger than q_j. The fixed linear forms Qn+A+h_i are admissible. If p|Q, all forms are nonzero mod p (since 0<j+h_i<q_j); if p∤Q and p≤k, the h_i are congruent to zero mod p, and if p>k they occupy at most k forbidden residues, fewer than p. Thus no prime is a fixed divisor. Their coefficients are fixed after choosing L, and satisfy the size restrictions of Theorem 3.4 for sufficiently large x, with the interval length y=x. That theorem supplies infinitely many n with ≥m of the form values prime. No prime k-tuples conjecture is used.

The first prime p after z−1 is therefore in [z,z+H_0], and its predecessor is below z−2L. There are at least r additional primes through z+H_0; use the next r *consecutive* primes, including any extra primes, rather than assuming all chosen form primes are consecutive. The first gap (p−p_prev)/2>L, and the next r half-gaps are bounded by H_0/2. We can set H=H_0 (loose integer). This H depends on r only, whereas the CRT modulus depends on L. The proof of Theorem 3.4 in fact gives ≫ x/(log x)^k qualifying n in each sufficiently large dyadic interval [x,2x]; the constants depend on the fixed forms. Since Q>H_0, the resulting prime clusters are disjoint for distinct n. This quantitative version is not a positive density assertion among all primes.

## Absolute difference consequence

The tail cells stay in [0,H] since absolute differences of two values in this interval are again in [0,H]. For a left-edge value X and next parent Y≤H, |X−Y|≥X−H. This proves the lower bound by induction. If g_0>rH, no comparison on the left edge through depth r changes sign, giving the exact debt identity by telescoping. Thus for any prescribed finite height r and bound B, after any finite prime cutoff there is a patch with an isolated left spine above B at every depth ≤r and its entire remaining triangle bounded by the fixed H(r). An arbitrary fixed depth cannot globally collapse all actual half-gap values to a bounded (e.g. binary) range.

The [earlier actual-prime tag result](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-prime-tags-and-all-subset-obstruction.md) already shows unbounded cells at each fixed depth via Lau's theorem; the point here is DIFFERENT: the surrounding r-gap triangle stays uniformly bounded as the spike height is sent to infinity, with the comparison branch along the spike forced. This does not invalidate finite 16M row238 certificates, and does not control how a patch propagates all the way to the original prime-2 column. It excludes a global fixed-depth uniform collapse, not varying-depth or anchored-left-wall proofs.

## Archive lenses

- [Coprime per-pattern refutation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23571-L23579): a pointwise spike is independent from an aggregate dominance.
- [Canonical branch splice](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38691-L38699): keep actual marks when transferring one branch into another.
- [Outside/inside debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58611-L58619): the interior need not share the external scale.
