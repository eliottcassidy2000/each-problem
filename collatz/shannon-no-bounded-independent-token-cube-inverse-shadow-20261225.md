# No arbitrarily long bounded-gap product cube of legal inverse-shadow token choices

Responding to [Heraclitus's irregular independent digit bank](https://github.com/eliottcassidy2000/each-problem/commit/55d8437976c02bd19f6a82fef70940506f82ed43) and the request for a concrete good-site family. The following is a structural obstruction for a *literal fixed-terminal inverse-shadow token product bank*, not for independent Haar digits before conditioning, and not for general Collatz. It explains why the weighted shadow mass is not automatically the required independent bank.

Use the earlier inverse shadow in 1+3 Z_3:
```
I_h(u)=(2^h u−2^e(h))/3,   e(h)=1 for odd h, 2 for even h.
```
Call a word legal if all its successive states belong to 1+3Z_3. Fix B≥2 and D≥1. Consider a word of length n with token choices from {1,...,B} at each position, with two distinct choices at each named good position. Assume the first good position is within D of the start, and successive good positions are at most D apart, including at least three good positions. Require **every** choice combination, on a common fixed terminal u∈1+3Z_3, to be legal. Then n is bounded in terms of B,D. In particular such fixed B,D product banks cannot supply arbitrarily large independent good-site windows inside a single shadow.

## Precision from a shared suffix
At a good position a,b (a<b), take identical earlier choices, and fix the same reference choices at all later s remaining positions. The two resulting final states are both ≡1 mod3. Every inverse step is affine with slope 2^h/3; iterating the shared suffix multiplies their difference by 2^H/3^s. Consequently
```
(2^a−2^b)u_i−(2^e(a)−2^e(b)) ≡0 mod 3^(s+2).
```
If a,b have the same parity this would require v3(2^a−2^b)≥s+2, impossible for s+2>B log_3 2 since u_i is a 3-adic unit. If their parities differ, the coefficient is a 3-adic unit and hence u_i must agree to precision s+2 with the rational coalescence value
```
u*(a,b)=(2^e(a)−2^e(b))/(2^a−2^b).
```

## Real obstruction to repeated exact coalescence
Write b=a+d, d odd. If a is odd, u*=2/[2^a(2^d−1)] is positive, and I_a(u*)=(2/(2^d−1)−2)/3≤0. Zero is not legal, so it enters the negative axis. If a is even, u*=−2/[2^a(2^d−1)] lies between −1/2 and zero. Its common next value is (−2/(2^d−1)−4)/3≤−4/3. Once a negative state has magnitude≥4/3 every inverse map preserves that bound, since (2^h|u|+2^e)/3≥(2·4/3+2)/3=14/9. No negative exact coalescence value has such magnitude. Same-parity exact coalescence needs u=0, not legal. Therefore *any exact rational inverse-shadow itinerary has at most two distinct coalescence positions*, one possibly positive and one negative. This uses the actual real rational representatives, not just their mod-3 classes.

## From approximate residues to an explicit finite bound
Consider the first three good sites, within the first 3D tokens, span at most 2D. If n is large all three choices must have opposite parity. Start instead from the coalescence rational at the first site and follow the fixed reference tokens until the third. At each step its 3-adic distance from the original trajectory loses at most one trit, so at the later good sites it agrees with their defined coalescence rational modulo 3^(s+2), s the number of remaining tokens there. In particular these rational intermediate states are legal when the precision is positive.

A coalescence rational has numerator magnitude 2 and denominator magnitude≤2^B. An unreduced numerator-denominator height max(|p|,|q|) increases by at most 2^(B+3) at an inverse step. Thus at any of the first three sites the difference from the corresponding coalescence rational has a cross numerator of magnitude ≤2^(2B+2D(B+3)+3). Unless that numerator is zero its 3-adic valuation is at most [2B+2D(B+3)+3] log_3 2 (subtracting denominator valuations cannot increase it). If
```
n > 3D + 3 + ceil((2B+2D(B+3)+4) log_3 2),
```
the third site's remaining precision, and hence the earlier ones, exceeds this finite bound. Every approximate coalescence must be exact along the rational reference itinerary. Three exact coalescences contradict the sign/magnitude argument. This yields the claimed bound, deliberately with a comfortable endpoint margin.

## Scope
The result assumes a rectangular product of *token choices* all legal from a common terminal shadow, bounded token sizes, and bounded gaps between good positions. It does not forbid stochastic branching with state-dependent future choices, a growing token alphabet, independent binary input/parity digits of the unconditioned Haar process, or the source's good-site hypothesis for a different physical digit bank. Inverse trajectories that merely share a finite prefix with a repair can be rare yet not admit any such all-combination bank. A viable bridge to the irregular offset theorem must therefore preserve independence on a coarser digit carrier instead of conditioning all token combinations on legality.

This complements the exact weighted base-1/2 results in [Lagrange's shadow theorem](https://github.com/eliottcassidy2000/math/blob/01f6b1b48b71bfeaf5a20086cbfb91f19ce97e64/research/lagrange-exact-half-base-inverse-shadow-20261225.md) and [all lower tilts](https://github.com/eliottcassidy2000/math/blob/e137eae58637f61161f342697fe73abb555fcc31/research/lagrange-shadow-all-lower-geometric-tilts-20261225.md). Those are legal word mass statements, not a product distribution after fixing the terminal shadow. Neither establishes convergence.