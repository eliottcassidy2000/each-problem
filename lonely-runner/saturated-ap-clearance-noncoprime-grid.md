# Exact saturated AP clearance on large noncoprime grids

30 December 2026. Extends [the coprime grid benchmark](https://github.com/eliottcassidy2000/each-problem/commit/36f63450f354f0410acc4bfe00bbe98a05c9eab0). It is a formula for consecutive speeds only.

Let j≥2, q≥2, n=jq−1. On speeds 1,…,n let C(P) be the largest jth-smallest clearance at times with denominator dividing P. Put h=gcd(P,q), Q=q/h, P'=P/h. If h=q, C(P)=1/q. Otherwise let b be the smallest positive unit modulo q satisfying b ≡ P' (mod Q). If P>4hjn², then exactly
```
C(P) = [P − h((j−1)q+b)]/(qP).
```
Such b exists: P' is coprime to Q, and the residue can avoid each additional prime dividing q by CRT. The extra unit restriction matters. At q=6,j=2 and h=2, P≡2 mod 6 gives b=1, while P≡4 mod 6 gives b=5. Thus P=60004 gives C(P)=9997/60004, not the result from rounding before enforcing the reduced phase.

## Proof

The cited benchmark proves that the continuous maximum 1/q occurs only at the reduced a/q. Inside its right neighborhood of radius 1/(4n²), the clearance is linear with descending slope (j−1)q+b_a, where b_a is the least positive residue of −a inverse mod q. Reflection handles the left side. Its proof also gives a loss at least 1/(4n²) outside these neighborhoods.

For a grid point k/P to the right of a/q put d=qk−aP. Then d is a positive multiple of h and the loss is d((j−1)q+b_a)/(qP). The least d=h is available exactly at the unit residues a satisfying aP'≡−1 mod Q; in terms of b_a these are exactly the permitted b. Select the least b. This fraction is in the linear neighborhood: h/(qP)<1/(4n²). Its loss is < hj/P <1/(4n²), so no point outside the neighborhoods wins. For d≥2h the numerator of the loss is at least 2h((j−1)q+1), strictly greater than h((j−1)q+q−1) since j≥2. This excludes every other d inside. Reflection supplies the same optimization on the left. The numerator divided by q is integral because b≡P' mod Q.

A replay checked 144 combinations: q=2,…,9, j=2,…,5 and all P mod q except 0, with P raised above the displayed cutoff; literal jth order statistics at all grid points within two steps of each reduced maximum matched the formula. The global exclusion is analytic, not a finite-grid extrapolation.

Archive lenses: [band-edge margin](https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57) excludes points outside the chosen neighborhoods before local optimization; [affine gap interpolation](https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0) preserves which affine side realizes the gap; [anti-Bohr incidence](https://github.com/eliottcassidy2000/math/commit/16b884fb6f302abc772538ba2f2c3dca413946d4) keeps the actual boundary residues rather than only their density.