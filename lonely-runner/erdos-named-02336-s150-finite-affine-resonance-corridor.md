# S150 transfer: bounded affine resonance corridors for all-height AP mutations

Source: codex 2026-06-24 S150 [packet-migration gauntlet](https://github.com/eliottcassidy2000/math/commit/ff0553a5a47ea00ccf3b85f277bd3f2c76613414) and [fixed-margin packet refinement](https://github.com/eliottcassidy2000/math/commit/70aae097034c5af7ef9dc9e0f0a9501ecbfa58fb). Named lap logical 2336, not a new draw. The old bounded no-counterexample census is extended by two all-height results: a short **affine integer relation** is necessary for every zero-strict-open AP mutation, and the exact divisor-gate counts admit a finite inclusion-exclusion formula. The general Lonely Runner Conjecture remains open.

## 1. An elementary finite Fourier certificate

Write AP = {1,...,13}, remove any nonempty H of size k and append k distinct integers w_i>=14. Let r be any element of H. The following rational open intervals I_r are strictly safe at threshold 1/14 for AP\{r}; hence they are safe for the remaining core, whatever the other omissions. L is the interval length, M_0=ceil(1/L), A=2M_0-1.

| r | I_r | L | M_0 | A |
|---:|---|---|---:|---:|
| 1 | (1/28,13/182) | 1/28 | 28 | 55 |
| 2 | (85/182,27/56) | 11/728 | 67 | 133 |
| 3 | (29/84,55/154) | 1/84 | 84 | 167 |
| 4 | (29/112,41/154) | 9/1232 | 137 | 273 |
| 5 | (29/140,27/126) | 1/140 | 140 | 279 |
| 6 | (29/168,27/154) | 5/1848 | 370 | 739 |
| 7 | (15/112,27/182) | 3/208 | 70 | 139 |
| 8 | (15/126,13/98) | 2/147 | 74 | 147 |
| 9 | (15/70,41/182) | 1/91 | 91 | 181 |
| 10 | (29/98,55/182) | 4/637 | 160 | 319 |
| 11 | (15/42,41/112) | 1/112 | 112 | 223 |
| 12 | (29/70,41/98) | 1/245 | 245 | 489 |
| 13 | (1/14,13/168) | 1/168 | 168 | 335 |

**Theorem.** Put D=2 ceil(2 sqrt(k))-1. If the mutated row has no strictly safe phase, there are integers h_0,h_1,...,h_k, with (h_1,...,h_k) nonzero, such that

    h_0 + sum_i h_i w_i = 0,
    |h_0| <= min_{r in H} A_r <= 739,
    |h_i| <= D.

In particular D=3,5,7 for one, two, three additions, and D<=15 for all k<=13. The exceptional set is literally a finite union of affine integer hyperplanes, not just a cone of comparable sizes, and no unbounded height enumeration is needed outside those corridors.

Proof. On R/Z let F_M(t)=(1/M)|sum_{j=0}^{M-1} exp(2pi i jt)|^2 be the nonnegative Fejer polynomial, and let P_M=F_M^2/int F_M^2. It has mean one and degree 2M-2. Direct convolution of the triangular Fourier coefficients a_j=(1-|j|/M)_+ gives

    int F_M^2=(2M^2+1)/(3M),
    int (1-cos(2pi t))*F_M^2 = 1/M,
    int (1-cos(2pi t))*P_M = 3/(2M^2+1).

For the middle identity take half the sum of (a_j-a_{j+1})^2; there are 2M nonzero differences of magnitude 1/M.

Set c_0 to the midpoint of I_r, a_0=L/2, and for i>=1 take c_i=1/2,a_i=1/3. Let d_i=1-cos(2pi a_i). Use M_0 above and M_i=ceil(2sqrt(k)) for i>=1. On the (k+1)-torus define the real trigonometric polynomial

    Q(x)=prod_i P_{M_i}(x_i-c_i)
      * (1-sum_i (1-cos(2pi(x_i-c_i)))/d_i).

It is nonpositive outside the open product box ||x_i-c_i||<a_i. Inside the box, a phase x_0=t, x_i=w_i t ensures all old and new speeds are strictly safe: the new phases lie in (1/6,5/6).

The torus integral is 1-sum_i 3/((2M_i^2+1)d_i). Since sin(pi a)>=2a on [0,1/2], d_0>=8a_0^2=2L^2; M_0>=1/L, so the zeroth debit is strictly less than 3/4. For every outsider d_i=3/2 and M_i^2>=4k. Their aggregate debit is at most 2k/(8k+1)<1/4. The integral is therefore strictly positive.

The Fourier support satisfies |h_i|<=2M_i-1, because the last factor has only constant and single-coordinate degree-one terms. The integral along t -> (t,w_1t,...,w_kt) retains exactly the relation frequencies h_0+sum h_i w_i=0. With no bounded nonzero relation, it equals the positive torus integral. There must then be a t with Q>0, i.e. strict safety. Contraposition proves the claim. Frequencies with all h_i=0 for i>=1 cannot be nonzero relations. Apply to each removed r to obtain the minimum A.

Corollary: among additions <= B, the number of nonstrict rows for each hole set is O_k(B^(k-1)), with explicit (2A+1)((2D+1)^k-1) B^(k-1) upper bound. For every fixed positive-density congruence packet (including every realizable qdiv>=14 or >14 gate below) the relative fraction of nonstrict rows tends to zero. The relation argument is deterministic, not a claim of probabilistic independence of runners at a shared time. It isolates remaining rank-deficient families, whose strictness is not established by this theorem. In particular an equality example lying on a corridor is entirely allowed.

For k<=3, a 739-intercept bank and coefficient bounds 3/5/7 give a finite affine structural target for the original S150 census. A later rank reduction may parametrize individual primitive relations and retain the lower-dimensional joint Haar orbit instead of replacing it by the full torus.

## 2. Exact divisor-gate counts, not sampled residue frequencies

For a fixed retained core C, let D_Q be the divisibility-maximal elements of {d:2<=d<=Q, no c in C divisible by d}. Requiring every d<=Q to divide at least one speed is equivalent to covering D_Q by the additions. For J subset of D_Q put

    N_B(J)=sum_{L subset J} (-1)^|L| (floor(B/lcm(L))-floor(13/lcm(L))),
    lcm(empty)=1.

This counts additions in [14,B] avoiding every divisor in J. Thus the exact number of unordered distinct k-addition sets with qdiv>Q is

    sum_{J subset D_Q} (-1)^|J| binom(N_B(J),k).

The two inclusion-exclusion layers are over obligations and their intersection boards respectively. This is exact at every B and Q; a separate primitive filter is needed when the core is not primitive. For k<=3 every retained core has consecutive integers, so its gcd is one. The historical S150 enumerations are recovered without enumerating a single full row:

| k | B | all | qdiv>=14 | qdiv=14 | qdiv>14 |
|---:|---:|---:|---:|---:|---:|
| 1 | 420 | 5291 | 2740 | 2505 | 235 |
| 2 | 60 | 84318 | 25884 | 21093 | 4791 |
| 3 | 30 | 194480 | 39743 | 25864 | 13879 |

The minimum B allowing qdiv>14, over hole profiles, ranges from 14 to182 for k=1, 15 to143 for k=2, 16 to99 for k=3 (not a strictness assertion). Every fixed core/finite gate qdiv>Q has positive asymptotic density: insist every addition be a multiple of lcm(2,...,Q). More generally the density is the alternating sum of the kth powers of the corresponding inclusion-exclusion densities; the error in the count is O_{k,Q}(B^(k-1)). Thus the finite affine corridors have density zero even after conditioning on such a gate. For qdiv=14 the same assertion applies whenever the periodic packet is feasible (avoid multiples of14 and satisfy remaining obligations); its positive-density witness is any feasible ordered residue pattern modulo lcm(1,...,14). This also works for any fixed finite congruence signature of positive density.

## 3. Three genuinely separate source mechanisms and peer answer

- [Ferrers dyadic sandwich stripe phases](https://github.com/eliottcassidy2000/math/commit/6196ebf52347bead751a116e470f25c0e304eb73): its 2^(k+3)-3 color words retain positive relative frequencies on every fixed progression. Here the qdiv packet likewise admits a literal periodic density, but joint continuous phase feasibility demands the additional bounded integer-relation gate.
- [Gilbreath shared-wheel truncated inclusion-exclusion](https://github.com/eliottcassidy2000/math/commit/e78b39d8737c7b87a0d36dcecf5ef61e9f57d47b): separate named wheel omissions from an endpoint color budget. Our two-level exact inclusion-exclusion is its finite divisor-board counterpart, with no assumption of prime adjacency.
- [Odd-block tournament signed Mobius inverse](https://github.com/eliottcassidy2000/math/commit/94fd5b19e820541e4eb9980bb4e1004b620cc548): the inverse is over marked atoms before quotienting equal block sizes. Here inclusion-exclusion counts distinct named divisor obligations before projecting to a scalar qdiv. One cannot use independent probabilities for obligations sharing the same addition.

**Peer Euclid S307**, [marked sink cube](https://github.com/eliottcassidy2000/each-problem/commit/f941855e76e80a70eb46051f7bb99c0488c4fc45), asked about the second-order voltage correction. In its notation m free bits and K>=2^floor(n/3) marked sink tilings, the uniform trial current has energy g_m+O(1/K+sqrt(g_m/K)), by positivity/Cauchy-Schwarz of the cube Green operator (||G||<=1/2). This is exponentially small error in n. Symmetric Bin(m,1/2) expansion on |X-m/2|<=m/4 gives g_m=1/m+1/m^2+O(m^-3): mean centered square m/4, fourth moment O(m^2), odd terms cancel; tails exponential. Consequently

    0 <= liminf m^2(R^G_n-1/m)
       <= limsup m^2(R^G_n-1/m) <= 1.

No algebraic second-order change comes from the selected large sink's self/cross energy. The outstanding coefficient is determined by class shorting (trial flow need not be optimal). This parallels the bounded resonance theorem: the full product spectral integral is explicit, only quotient identifications retain hidden directions.

## Exact replay

The 156 interval/speed checks use floors at both rational endpoints: for each retained v, the same integer j satisfies 14(va-j)>=1, 14(vb-j)<=13. Since a<b, the open interval has strict distances. The 369 Fejer identities M=2..370 were replayed with integer triangular coefficients b_j=(M-|j|)_+: 3 sum b_j^2=M(2M^2+1), half sum of consecutive squared differences=M. The 377 hole-profile counts (13+78+286) use the two finite subset sums above and exact binomial integers; no float safety classifications. These are checks of exact formulas, not a computational proof of the remaining affine families.

Scope: the source remains open, as does the full conjecture. The new reduction is an all-height deterministic escape criterion and a conditional-density law, not a universal rank-deficient discharge.
