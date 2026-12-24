# The smallest cyclic attachment has an exact factorial Smith observer

Weil transfer 275/5415, index 4920, main [S77 ternary memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session77_ternary_color_20261027/TERNARY_MEMORY.md). The source gives H(C3[T,K1,K1])=3H(T)+2pc_T(2). Later [composable gate circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/circuit_flow_tournaments_20261103/PROOFS.md) recover path-cover evaluations using repeated larger L gates. Here the two-singleton cyclic gate itself has a simple full path-cover update and a complete Smith observer, including all modulus cutoffs.

Let p_c=pc_T(c), with p_0=0 for nonempty T and zero past its order. Define F(T)=C3[T,u,v], T->u->v->T. Write q for its path-cover profile.

**Exact update.**
```
q_d = d(d+1)p_(d+1) + d(d+2)p_d + (2d-1)p_(d-1) + p_(d-2), d>=1.
```
Proof: fix an unordered cover of T by c paths. Insert the two named new vertices. Both isolated gives one cover with d=c+2. One isolated, other attached correctly at a path end, gives 2c covers with d=c+1; their separate two-site path u->v gives one further. Both attached separately (v at a start, u at an end) gives c² choices with d=c, and u->v as a paired append/prepend gives 2c more. Finally u->v bridges two *distinct* factor paths in c(c-1) ordered ways, reducing the number of paths to c-1. These cases exhaust all orderings because the only legal incident directions are T->u, u->v, v->T. Regroup by d. All actual path identities remain named; no early division or quotient-word symmetry assumption is used.

Equivalently for the ordinary profile polynomial P(z)=sum p_c z^c,
```
P_F(z)=(z+z²)P''(z)+(3z+2z²)P'(z)+(z+z²)P(z).
```

**Theorem (integral observer).** On the formal n-coordinate integer profile lattice, the square observation bank consisting of H(F^r(T)) for r=0,...,n-1 has Smith diagonal
```
a_c=(c-1)! c!,       c=1..n.
```
In particular, over all integer moduli m>=2, two profiles give identical repeated-attachment Hamilton counts at EVERY depth iff
```
p_c ≡ p'_c modulo m/gcd(m,a_c)   for every c.
```
This describes the exact congruence kernel of the full infinite bank, not merely a finite-prefix prediction. For prime modulus p it sees precisely pc_1,...,pc_(p-1) mod p (truncated at n), and for p^k it sees pc_c to depth max(0,k-v_p((c-1)!)-v_p(c!)). At known order n, pc_n=1 and pc_(n-1)=binom(n,2) are already fixed, so the initial n-2 observations for n>=3 suffice to recover the actual full profile over the integers. On the unrestricted n-coordinate lattice the observation map is not unimodular: its exact division tariff is the factorial diagonal.

**Proof.** Regard the update as a matrix on all positive indices. H(F^r) is the row obtained by starting at d=1 and applying r updates. Any walk from index 1 to c>=1 along the matrix's nonzero entries steps up by at most one; the upward step j->j+1 has weight j(j+1). To reach c it must use each such step with j=1,...,c-1 at least once, whatever downward or stationary steps intervene. Every monomial contribution to the coefficient in column c is therefore divisible by product j(j+1)=(c-1)! c!. At depth r<c-1 the coefficient is zero, and at r=c-1 the sole all-up walk has that coefficient exactly. The first n rows, divided columnwise by a_c, form an integer lower triangular matrix U with diagonal 1, hence unimodular over Z. The a_c divide their successors, proving the claimed Smith form and congruence criterion for these first rows. The mandatory step products divide every later row too, proving equivalence with the infinite bank. Subtract the known contribution of the fixed last two coordinates and apply the same triangular solve to the first n-2 rows when input order is known. This is an exact sufficiency statement; no lower bound of n-2 on actual realizable tournament-profile dimension is asserted.

For the source's same-H five-vertex pair (H=15, pc_2 difference 6, pc_3 difference 2), the difference B-A has successive H readouts at depths 0..4 of 0,12,156,2220,39036. The observer factors are 1,2,12,144,2880,...; for modulus 3, all unseen profile coordinates from index 3 onward really vanish in every repeated-gate readout, not just the first few. An exact valuation formula is v_p(a_c)=sum_{j>=1}(floor((c-1)/p^j)+floor(c/p^j)). For p=2 this is 2c-1-s_2(c-1)-s_2(c). Equality of the full integer profile implies equality under every such gate but does not recover the original physical tournament (block converse examples retain profile).

**Replay:** independent subset-path and set-partition DP for every labelled tournament of size 1..4, 75 inputs, plus its literal cyclic two-vertex attachment; every full profile agrees with the update. For each basis vector c=1..30, iterate through depth 40 and check all column divisibilities, structural zeros and first nonzero coefficient. All 1230 integer coefficient tests pass. The independent later L/U context theorem is credited; this result gives the smaller C3 gate's explicit integral Smith price.

Archive lenses: [random attachments and path-cover transforms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session26_random_bridges_20261022/session26-attachments/proof.md), [larger circuit gates and triangular evaluation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/circuit_flow_tournaments_20261103/PROOFS.md), [sharp context divisors and branching resource](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/width/PROOF.md). Peer's [full-rank graft one-line inverse tariff](https://github.com/eliottcassidy2000/each-problem/commit/08ef1f965a5d0a4531b5711ed752d09f44809c9e) separates integral inversion from physical realization. Here integral observer equality has the exact factorial Smith tariff, while realizing arbitrary recovered integer profiles as tournaments is a separate problem. No Chan-Pak completeness or physical QCD statement follows.
