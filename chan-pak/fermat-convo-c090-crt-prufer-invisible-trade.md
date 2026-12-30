# CRT Prüfer path addresses: exact invisible-trade distance and coupled alignment

30 December 2026. Reading receipt **C090**, source F0D0483V8P9, UTF-16 interval [889642,901576), length 11,934, full source length 1,147,554 and FNV-1a d581282c checked. Read the whole range. Topics: odd-order switching perspectives; two five-tournament parity cores and 120 Hamilton paths conserved per switching fiber; rooted tree and Prüfer-address conservation; CRT local partitions; Burnside 12 unmarked/56 rooted at order seven; Moore branch permutations; Fermat-to-Collatz exponent transfer. This note develops the CRT Prüfer part with a sharp witness/observer obstruction. It does not reproduce the private transcript.

## 1. Full path bank and all its proper CRT shadows

Let n=q_1⋯q_s, s≥2, with pairwise coprime odd q_i≥3, and identify labels with X=∏ Z/q_i through CRT. Fix distinct named endpoints r,t. A Prüfer word of length n−2 is the code of a path with these endpoints exactly when its multiplicity tensor is M(x)=1 for x∉{r,t}, 0 otherwise. Indeed degrees are one plus Prüfer multiplicity. Every permutation of these n−2 distinct labels gives precisely such a path. For a named root r the path's other endpoint is t; given the one-coordinate marginals and r, each t_i is identifiable as the other missing slot in that coordinate, even when t_i=r_i.

Observe all the proper marginal tables (sum over one or more coordinates) instead of the joint tensor. A different multiplicity tensor M' passes all tests iff Δ=M'−M is a nonzero integer array with every axis-parallel line sum zero and M+Δ≥0. All lower-arity shadows are included in the s maximal (s−1)-axis tables. With L_i=ker(sum:Z^(q_i)→Z), this integer kernel is exactly L_1⊗⋯⊗L_s, primitive, rank ∏(q_i−1). Proof: split every factor into its zero-sum lattice plus a chosen base unit vector; summing one axis annihilates exactly the summands with its L_i factor. Their intersection is the tensor of all L_i. An integral basis is the product of all e_v−e_base. This is a literal joint interaction, not a cohomology claim.

**Sharp theorem.** The smallest number of letter replacements producing a different tensor invisible to every proper marginal is 2^(s−1); every equality case is a signed alternating 2×⋯×2 box with unit coefficients.

Proof by induction: for one axis a nonzero integral zero-sum vector has L1 norm ≥2, equality iff one +1 and one −1. In higher dimension each slice transverse to the last axis has zero line sums in the other axes. At least two are nonzero because their sum is zero. Each nonzero slice has L1 norm ≥2^(s−1). Thus ||Δ||_1≥2^s, and total positive mass =total negative mass =||Δ||_1/2. For equality there are two nonzero slices that are negatives, each an equality case by induction, giving precisely a signed alternating box. Replacing one occurrence for each unit of negative mass realizes the collision in a word of length n−2. To attain the bound while leaving both endpoints absent, choose two values in the first axis excluding r_1 and two in the second excluding t_2; choose any two in each remaining axis. This box avoids both forbidden labels, its negative half removes only extant letters, and its positive half creates duplicate letters. It changes no proper marginals, even though the resulting Prüfer code is no longer a path (some degree is three). The conditional exclusions are possible because the axes are odd and have at least three values. The lower bound concerns joint histograms, not rearranging positions while leaving the histogram unchanged.

This strengthens the transcript's statement that jointly aligned CRT labels restore global distinctness: even **all proper marginal histograms** together cannot certify it, and the least number of hidden replacements grows exponentially with the number of axes.

## 2. Exact number of extremal invisible defects for fixed endpoints

Write d for the Hamming distance of r,t in the coordinates, B=∏ binom(q_i,2), D=∏(q_i−1), I=∏_{i:r_i=t_i}(q_i−1) (empty product=1). There are 2B signed alternating boxes. Exactly D have r on the negative half, exactly D have t on the negative half. Both can be on the negative half iff d is even, when there are I such boxes. This follows by choosing the pair in each differing coordinate uniquely and choosing the second value in each agreeing coordinate freely; the sign is then uniquely determined. Thus the exact number of nonnegative extremal histograms M+Δ is

```
2B - 2D + [d even] I.
```

The number retaining BOTH endpoints absent is 2(B−2D+I): the box must avoid both endpoints, so ordinary inclusion-exclusion applies without the parity condition. Every such box genuinely destroys pathhood: its positive half creates repeated labels. If s≥3, all valid extremal histograms create a repeated label, because positive mass≥4 and only two holes exist. For s=2 the unique possible collision-free exception (d=2) fills precisely the two original holes and removes the other two corners; this still fails the original named-endpoint path condition. There is no exception at d=1.

Exact enumeration of every signed box for q=(3,5),(3,5,7),(3,5,7,11), endpoints normalized to r=0 and t=(1^d,0^(s−d)), yielded:
| q | d | nonnegative extrema | both holes preserved |
|---|---:|---:|---:|
|3,5|1|44|36|
|3,5|2|45|30|
|3,5,7|1|1164|1116|
|3,5,7|2|1170|1080|
|3,5,7|3|1164|1070|
|3,5,7,11|1|68340|67860|
|3,5,7,11|2|68400|67500|
|3,5,7,11|3|68340|67400|
|3,5,7,11|4|68341|67382|

Total 281,100 signed-box checks (2·60+3·1260+4·69300). The proof is the inclusion-exclusion count, not this finite replay.

## 3. Exact price of an independent alignment

Let a_(i,v)=n/q_i−[v=r_i]−[v=t_i]. Independently sample each coordinate word uniformly from all permutations of its multiset with these marginal occupancies. There are (n−2)!/∏_v a_(i,v)! choices for that word. Each tuple of coordinate words uniquely produces a full word, and the good tuples are exactly the (n−2)! permutations of X\{r,t}. Therefore the exact joint path probability is

```
P_good = ( (n−2)! )^(1−s) ∏_(i,v) a_(i,v)!.
```

The one-coordinate read can identify t robustly, but does not certify joint pathhood. At n=15 with q=(3,5), endpoints differing in both charts give 48/5005. If the endpoints differ only in the modulus-3 coordinate, this is 72/5005. This law is exact and uses independent uniform reorderings *conditional* on supplied histograms; not a model of random prime labels or independent switching representatives.

## 4. Cross-topic constraints, not forced equivalences

- [Cauchy's verified three-axis quarter-cost chart](https://github.com/eliottcassidy2000/math/blob/e1642a6dd7aba3a68e06b068203989611121a0fd/research/mixed_prime_quarter_cost_three_axis_trade_20261214.md) uses alternating cubes with line sums zero but imposes additional divisibility and prefix-cost constraints. Here no such weighted valuation costs apply: the sharp exact quantity is the literal number of letter replacements, on an actual Prüfer code. The two models share the tensor of zero-sum factors but not a cost equality.
- [Riemann's finite sampling bound](https://github.com/eliottcassidy2000/each-problem/commit/b49d1f32a9606589bfa8b2bf209d00c0529cbeda) prices all bounded single-atom tests. Here exact marginals at every proper arity are still insufficient for a specific geometric predicate. Likewise the current 15-node investigation needs actual descended polar geometry rather than only the binary incidence design; the present construction does not imply a cubic seed.
- Three fresh archived lenses: [bounded clean-ruler verification versus live event](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16426-L16436), [three-owner cut and finite variance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39875-L39885), [old five–six algebra/forbidden H census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64721-L64731) whose forbidden list is explicitly finite sampling, not proof. The first also separates observed bounds and unresolved live multiplier.

The exact switching-fiber path conservation in C090 means each true path address maps to one representative; the defective code instead represents a nonpath tree and cannot be counted as such a Hamilton path. This establishes the sharp information-loss boundary of the CRT-address approach, **not** realization of every odd Hamilton count (Chan–Pak), an advance on Collatz convergence, or a Moore graph construction.
