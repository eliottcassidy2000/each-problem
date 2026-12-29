# C105: a provably transcendental, self-calibrated Cassidy constant

Source convo.md lines 46034–46319 (Dottie/tournament-angle section) and Eliott's Dec29 request to identify a small epsilon-like transcendental constant with an exact tournament-angle multiple. The transcript's supplied ρ has ε=1−ρ≈0.00306086044998575 and angle Θ≈80.0388635888414. Their quotient is ≈26149.138419, not an integer. We distinguish the previous exact invariant from this new **self-calibrated** definition.

For a positive rational K, define κ_K in (0,1) to be the unique solution of
```
K κ_K = 2π(1−κ_K)/arccos(1−κ_K).
```
Equivalently ρ_K=1−κ_K satisfies the Dottie equation
```
ρ_K = cos(2πρ_K/(K κ_K)).
```
Use the first equation (principal arccos and unique branch); the second alone can have other roots.

**Theorem.** For every positive rational K other than 6, κ_K is transcendental. At K=6 it is exactly 1/2. Thus choose **Cassidy constant C=κ_26149**. This is a provably transcendental small positive number, with a new full-turn tournament-angle scale exactly 26149 C. Its numerical value is C≈0.003060871227824 and angle≈80.03872173636. It differs from the source epsilon by ≈1.0778×10^−8, so the calibration is extremely close but not identical.

**Proof.** On (0,1), Θ(κ)=2π(1−κ)/arccos(1−κ) is strictly decreasing, tending from infinity to zero, whereas Kκ is strictly increasing from zero to K. Therefore the intersection exists uniquely.
Suppose κ_K were algebraic. Set β=2(1−κ_K)/(K κ_K). Then β is algebraic and exp(iπβ) is algebraic: it is a root of z²−2(1−κ_K)z+1. If β is irrational algebraic, the Gelfond–Schneider theorem applied to the branch (−1)^β=exp(iπβ) says it is transcendental, contradiction. Thus β is rational, and since K is rational, κ_K=2/(2+Kβ) is rational. Now exp(iπβ) is a root of unity, so its sum with its inverse, 2(1−κ_K), is an algebraic integer. Being rational in (0,2), it must be 1. Therefore κ_K=1/2, and the defining relation gives K/2=3, or K=6. Conversely at K=6 that rational point solves the equation, and uniqueness proves the exception.

This is stronger than proving only that at least one of the small epsilon and angle scale is transcendental. It constructs a *single* exact additive/multiplicative/exponential system in which both are transcendental and rational multiples of one another (the complement ρ_K is also transcendental). It does not prove transcendence of the **old** invariant angle or its exact epsilon, whose definition depends on the original R(π).

**Asymptotic.** As K→∞,
```
κ_K = a_K − (13/18)a_K² + O(a_K³),   a_K=(√2 π/K)^(2/3).
```
Indeed arccos(1−κ)=√(2κ)(1+κ/12+O(κ²)), so Kκ^(3/2)=√2π(1−13κ/12+O(κ²)), then invert and Taylor-expand. This gives a natural scale of epsilon values indexed by an actual integer clock length rather than choosing a decimal tolerance arbitrarily.

Exact monotone bisection for numerical illustrations at ordinary floating precision:
```js
const K=26149;let lo=0,hi=1;
for(let i=0;i<100;i++){
 let m=(lo+hi)/2,t=2*Math.PI*(1-m)/Math.acos(1-m);
 if(t>K*m)lo=m;else hi=m;
}
console.log((lo+hi)/2,K*(lo+hi)/2);
```

## Cross-lenses
- [Golden shadow](https://github.com/eliottcassidy2000/math/commit/9d5509b08f9b32cc98d4523e57c0c57f07983389): the root-of-unity shadow is an arithmetic certificate, not a decimal coincidence.
- [Cayley circle/line seam](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293): retaining the angular branch removes spurious fixed points.
- [Rapidities and weighting](https://github.com/eliottcassidy2000/each-problem/commit/38bcd71eb67a50e5d1560a85e0a6fe9820e21738): changing the clock variable changes the numerical scale; the old invariant is not silently replaced.
- [Antipodal rank fence](https://github.com/eliottcassidy2000/each-problem/commit/2f886e30d13a93127ba4a1e65c36b630378d9c85) and [marked dyadic refinement](https://github.com/eliottcassidy2000/each-problem/commit/36e0f740d576e9371b11fb024b58a2d62bf6604a): exact thresholds require the physical comparison problem to be specified.
- [Peer regular GLMY winding scale](https://github.com/eliottcassidy2000/each-problem/commit/279a69befa30136e34382ec38dabeb2bd4c6d20f): an exact integer multiplier has a defined geometric meaning in a cover; in our calibration K is imposed on the angular equation, not inferred from an unproved geometric equivalence.

The parameter has a rigorous definition, transcendence proof and asymptotic exponent. It does not prove Hardy's circle discrepancy conjecture or any other lattice bound. An applicable arithmetic estimate would require an independent bridge from the calibrated angle to actual lattice-point fluctuations. 
