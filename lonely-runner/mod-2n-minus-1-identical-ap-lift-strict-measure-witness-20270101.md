# Exact identical shell read across the LRC construction/measure split

Source [monad-explorer S709](https://github.com/eliottcassidy2000/math/commit/2518c8c3daf8715903ba6820490f98fac12f76ad), HYP-2286, says the signed mod-(2n-1) shell apparatus is blind to the n-divisible residual. Here every marked residue and every signed read agrees exactly between a tight AP and a loose positive primitive configuration that contains a multiple of n.

Let n>=4, C=2n-1, V={1,...,n-1}. Choose any a∈V. Replace only a by 2na:
W_a=(V minus {a}) union {2na}.
The ordered marked residues modulo C agree on V and W_a (2n=1 mod C), hence every signed folded pair-clock, pair-sum histogram, and homometry class read modulo C is exactly identical. Yet V has no multiple of n and M(V)=1/n, while W_a contains a multiple, is gcd-one (if a=1 retain 2 and 3; otherwise retain 1), and satisfies
[
M(W_a)\ge 1/n+1/(4n²).
]
This is a concrete obstruction to recovering the residual membership or strict floor gap from any function of that mod-C data. It does not assert that a shell observable cannot be useful with additional physical information.

Proof. Use the literal time t=1/a+d modulo 1, where
d=3/(4an²)+1_{2a<n}/(2an).
The added runner has phase 2na t congruent to 3/(2n), whose circular distance exceeds 1/n+1/(4n²) for n>=4. For a>=2, every remaining nonmultiple of a has initial distance at least 1/a at 1/a, so its clearance at t is at least 1/a-(n-1)d. In the lower-half case 2a<n, subtracting 1/n gives
[2n²-n+3-4an]/(4an²) >= (n+3)/(4an²) > 1/(4n²),
using 2a<=n-1. In the upper-half case the same subtraction gives [4n(n-a)-3(n-1)]/(4an²) >= (n+3)/(4an²)>1/(4n²). The remaining multiples ka (k>=2) occur only in the lower-half case. Their phases are kad, at least 2ad=1/n+3/(2n²); they are <1/2 for a>=2 and n>=4, since kad<= (n-1)d <=(n-1)(1/(2an)+3/(4an²)) <1/2. For a=1, all remaining speeds j=2,...,n-1 have phase jd (modulo 1), and their minimum clearance is at least min(2d,1-(n-1)d), both >1/n+1/(4n²). This proves the explicit gap, uniformly across every deletion.

The time is the rational numerator 4n²+3+2n*1[2a<n] over 4an². Replay n=4..100, all a: 4,947 exact integer clearance comparisons, no failures. As a fixed named bank, W_a also lies outside the n-grid witness side, since speed 2na has zero phase at every n-grid time.

Scope: source S709 also references a contemporaneous independent unit-distance search that found a 32-site blob in the Eisenstein shell, so the separately published [32-site 97-edge witness](https://github.com/eliottcassidy2000/each-problem/commit/9c96b8e6cb49a448840602c1305aeedb768f32da) must be credited as independent verification/variant of the archival 32-site frontier, not a first discovery of that order. The present contribution is the exact mod-C collision and all-a strict gap, not that unit-distance discovery.
