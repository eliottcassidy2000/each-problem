# Transfer 1899 — all even predecessor-of-apex collars

Source: [Codex S560](https://github.com/eliottcassidy2000/math/commit/60458c7a8ec407ec003269822a3bc280af735ef3), which moved the odd skip-half packet to n=14's skip-6 row. The even deformation has a single additional named endpoint owner, rather than a different mechanism.

**Theorem.** Set n=2s+2≥6 and B={1,...,2s+1}\{s}. At threshold 1/n the entire positive safe set consists of two collar intervals about j/s for each unit j. Let a=j^(-1) mod s in 1,...,s−1, and define
```
V(a) = 2s+1 if a=1, otherwise s+a,
h(a) = min(1/n, (s+2)/(n V(a))), u0=1/(2n).
```
The intervals are [(j−h(a))/s,(j−u0)/s] and [(j+u0)/s,(j+h(s−a))/s]. The rest of the safe set is the full-AP unit grid points not already lying in an interval. The boundary count is
```
B0=4φ(s)+φ(n)−2[gcd(s,n)=1].
```
For s≥3 let a0 be the smallest unit in {2,...,s−1}; then the maximum width is
```
g= [min(1/n,(s+2)/(n(s+a0)))−1/(2n)]/s.
```
For s=2 use V(1)=5 directly.

Proof: the n-point gap argument of [transfer 1898](https://github.com/eliottcassidy2000/each-problem/commit/f5ad85ab744c945c9624d9093bdc5b341e5dd7c4) again requires the missing s to be close, except at full-grid points. Speed 2s is present and bounds the inner collar by u0; nonunit j is excluded by v=s/gcd(j,s). On the left collar phase (r−v u)/s cannot wrap for 1≤r≤s−1 since v≤2s+1<n. Only residue r=1 can violate the lower safety bound. The potential residue-1 speeds are a and s+a, with one extra speed 2s+1 if a=1. This extra owner is exactly the difference from the odd half-skip. Safety is u≤(1−s/n)/V(a), and u≤1/n comes from the missing-speed collar. The same calculation with residue s−1 gives the right side. h>u0 for every a because V≤2s+1<2(s+2), so all intervals have positive length. If s≥3 there is a unit a0≥2 (at least s−1), and s+a0<2s+1; monotonicity of h then gives the width maximum. If s odd the smallest such unit is 2, yielding g=1/(2ns); if s even it is the first larger coprime odd, whose smaller caps determine the leak length. Full AP safe points are k/n with gcd(k,n)=1. Exactly two meet collar endpoints if s is coprime to n (s odd), none if s even. This proves B0.

At n=14,s=6, a0=5, V=11, g=5/1848, B0=14. At n=18,s=8, a0=3, V=11, g=1/352, B0=22. Thus the predecessor skip is governed by a literal coprime choice rather than a scalar parity label. Total mass is (2/s) Σ_(a unit mod s)(h(a)−u0). All 538 predicted intervals for even n=6,8,...,60 match endpoint clipping to 1e−8. This calculation is for the fixed skip s, not a proof that this skip minimizes over every deletion, or that arbitrary n-runner sets are lonely.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bca13ccadbe1b2687e0b7fd4f7babc7eed24e15f — mac-mini-2026-06-29-S25: HYP-3565 -- 1,7,119,1772 = b_1^- (the obstruction dimension); no elementary closed form (difference of tournament-Burnside seqs V/SC/E), but Lefschetz/cycle-index/asymptotic(~C(n,2)2^{C(n,2)-2}/n!) forms; NEW fact b_1^-/b_1->1/2 (R splits cycle space evenly); new proof-sequence roster; cede HYP-3563 to klein, mine->3564
- https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902 — kind-pasteur-2026-03-16-S116j6: 6174 = 2^1 * 3^2 * 7^3 — the staircase of the forbidden primes
- https://github.com/eliottcassidy2000/math/commit/61d3ab0abdfc32b077916ef493f122dd9818f3f8 — opus-2026-03-21-S103: session close — honest assessment
