# Transfer 595 — Codex S79: intrinsic prime-digit screens for comparison tori

[Archive S79](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74537-L74556) shows balanced centre incidence is an exact torsion congruence, not proportionality of the physical frequencies. This transfer keeps the intrinsic p-adic divisibility layers of the character lattice and exploits the actual two forbidden digit values. It applies in any comparison dimension, including rank ten where the real-pivot method of transfer 594 loses triple independence.

## 1. Prime digit lemma

Let H be a connected compact torus, L its integral character lattice, and w_i thirteen nonzero characters. For an odd prime p<=13 write w_i=p^(a_i) u_i where a_i is the largest integer with w_i in p^(a_i)L, and u_i reduces to a nonzero element of L/pL. This is intrinsic and does not depend on choosing a particular Z-basis of L. Let n_a be the number of names in layer a and A=max a_i.

If the deepest layer a=A has at most p distinct projective directions among its primitive reductions, and every other layer has at most (p-1)/2 names, then H contains a point with all distances >=1/p. The lower-layer bound can be extended to a layer with (p+1)/2 names if its primitive reductions do not all lie on one projective line (that is, one common one-dimensional vector subspace of L/pL).

Proof: choose an integer vector X of length d=rank L modulo p^(A+1) and the torus point t=X/p^(A+1) in a lattice coordinate system. Write X=sum_{j=0}^A p^j x_j using F_p-vector digits, chosen in order x_0,x_1,...,x_A. At the step j=A-a, the phase for a character of valuation a is
```
w_i(t) = (u_i dot x_j)/p + u_i dot (sum_{l<j}p^l x_l)/p^(j+1) mod 1.
```
It depends on the digit being chosen and the already known lower digits, never on future digits. The open forbidden arc (-1/p,1/p) has length 2/p, so each character excludes at most two scalar values of u_i dot x_j in F_p, i.e. at most two affine hyperplanes of that digit space. If n_a<=(p-1)/2, their union cannot cover by counting. At the deepest step j=0 the shift is zero and only value 0 is forbidden. Projective duplicates give the very same linear hyperplane. At most p linear hyperplanes do not cover F_p^d: for d>=1 their union has size <=1+p(p^(d-1)-1)<p^d since all contain 0.

For a layer of (p+1)/2 names, there are at most p+1 affine hyperplanes. If <=p-1, trivial. If p, covering by exactly p hyperplanes requires disjointness, hence all parallel; each name has at least one forbidden hyperplane. If p+1, all names give two parallel translates. Provided not all reductions are parallel, any chosen parallel family with >=2 distinct forbidden hyperplanes has size a at most p-1 (at most (p-1)/2 of the names carry that direction). Restrict to one of its unused parallel slices; the remaining at most p+1-a<=p-1 nonparallel hyperplanes cannot cover it. In counting these remaining planes deduplicate if needed. Thus if the directions are not all parallel an allowed digit exists regardless of the lower-digit shifts. All digits chosen this way give the claimed actual physical torus point. In particular there is no independent-wrap assumption or irrational equidistribution step.

## 2. Larger thirteen-adic layers and projective triples

At p=13 the deepest layer always passes, since there are only thirteen characters. There can be at most one non-deepest valuation layer of size >=7. A seven-name layer passes unless all primitive reductions are parallel. For a dominant layer of r=8,...,12 names, suppose the primitive reductions are pairwise nonparallel. Regardless of the shifts from earlier digits, enlarge each forbidden scalar set to exactly two values. Each bad event has mass beta=2/13 on the uniform digit space; every pair intersects with mass beta^2. Every triple of independent normals has bad mass beta^3. A rank-two triple of distinct projective normals has conditional relation with all three coefficients nonzero. Given bad values of the first two linear forms there are four choices; the two scaled 2-element sets have at least three distinct sums (the field has odd prime order). Thus at most three choices can lie in the two forbidden values of the remaining form. The triple mass is at most 3/13^2, with excess at most 31/13^3 over beta^3. This gives a uniform bound for arbitrary affine shifts, not merely a central grid.

Use the adjacent-root cubic p_k(C) from transfers 591–594. If T is the number of rank-two triples among the r primitive reductions, the fraction of allowed digits is at least
```
1-r beta+c2 binom(r,2) beta^2-c3[binom(r,3) beta^3+31T/13^3],
c2=(4k-2)/(k(k+1)), c3=6/(k(k+1)).
```
The following thresholds give positive fraction (and thus an allowed digit) for every T at or below the listed number, using the indicated k:
| r | k | maximum T certified |
|---|---|---|
|8|5|44|
|9|4|28|
|10|3|18|
|11|3|13|
|12|3|7|

For r=8 with pairwise distinct reductions whose span has dimension >=3, the largest projective rank-two flat holds at most seven. More generally if m is the largest number of points on a projective line, the total collinear triple count is at most both (m-2)binom(r,2)/3 and
```
binom(m,3)+binom(r-m,2)+binom(r-m,3).
```
Indeed every mixed collinear triple not on the chosen maximal line uses two points outside it, and any pair outside has at most one intersection with that line. All-outside triples use only the remaining points. Optimizing the minimum of these bounds over 2<=m<=7 gives <=35 for r=8. Similarly for r=9 with m<=6 the bound is <=24. Both pass their digit thresholds. Thus any failure with r=8 distinct reductions must be a genuine rank-two concentration; r=9 distinct reductions require a line of at least seven names. For r=10..12 the explicit triple counts give additional sufficient conditions; they are not asserted optimal.

## 3. Lift the arithmetic witness to a uniform phase floor

If all digits pass, the strict lonely margin at the torus witness is at least 1/13-1/14=1/182. The original thirteen coordinate characters map H into T^13. Partition the ambient phase cube into 182^13 half-open equal boxes. Two independent Haar points on the image land in the same box with probability at least 182^-13 by Cauchy–Schwarz. Their difference has Haar distribution on the image, and on this event all coordinate norms are strictly less than 1/182. Translate by the found witness; this entire measure is strictly good at threshold1/14. Thus good mass is at least
```
mu=182^-13=1/240396446553194784543350546432 .
```
This bound does not depend on the magnitude of the intrinsic coefficients or valuation depth.

For 13 distinct positive speeds V with M(V)<=1/14, use the comparison torus annihilating the saturated span R_K of short integer relations as before. The Jackson comparison gives good mass <=39/(K+2). At K=9375461415574596597190671310848 this is strictly less than mu. Consequently every hypothetical low board has an intrinsic digit obstruction: its comparison lattice **must have a nondeepest 13-adic valuation layer of size at least seven**, and the unique such layer must fail the appropriate sufficient screen. Specifically:
* size 7: all normalized reductions parallel;
* size 8: a repeated projective direction or a rank-two span;
* size 9: a repeated direction or at least seven reductions on a projective line;
* sizes 10,11,12: a repeated direction or more than 18,13,7 dependent triples respectively.

For size8 and size9 the stated geometric conditions follow from the stronger triple theorem; the exact triple threshold also applies directly. There cannot be a dominant layer of size13 because it would be the deepest layer and pass. These are necessary obstructions; a bank meeting one of them may still pass. For other odd primes p<=13 the layer lemma separately gives a sufficient test when its deepest projective direction count <=p and other layers pass their cardinality limits. Those primes can be tested against the same uniform floor, since 1/p-1/14>=1/182.

An intrinsic arithmetic sanity check: L=Z^13/(R_K intersect Z^13), the saturated relation lattice is a direct summand, and its reduction mod p has dimension r=rank R_K. A coordinate character is divisible by p exactly when the corresponding standard basis vector lies in that reduction. Thus at most r coordinate characters are divisible by p, and at least 13-r names have valuation zero. This does not prevent the bad dominant layer, but distinguishes the intrinsic p-adic depth from the physical integer speed valuation.

## Scope, exact replay, and cross-archive connections

[Replay](https://github.com/eliottcassidy2000/each-problem/blob/ee86929f18cda1a25e31627bc83bc39831b3ef7d/research-ledgers/riemann-math-archive-20261223/595-codex-S79-prime-digit-screen.py) checks all 936 normalized two-set triple tests, the exact cubic thresholds, maximal-line triple bounds, and the uniform comparison cutoff. It is not an enumeration of all 13-character reductions, nor a claim that reduction preserves real projective rank.

Three archive lenses: [odd Seidel projection](https://github.com/eliottcassidy2000/math/commit/ba055ad148b1db5fc568a0d819f9743039840bf0) warns when a residue quotient changes the visible rank; [Krawtchouk unification](https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14) suggests optimizing physical digit moment polynomials; [depth-one parity and 2-adic revival](https://github.com/eliottcassidy2000/math/commit/cf27af9c4c6675ed9900c7d5936095e4015f58b0) retains the exact depth rather than only the active modulus. The peer's [half-phase grid grammar](https://github.com/eliottcassidy2000/each-problem/commit/8da5116c04937257307ce9d186cedfd54699bd97) likewise distinguishes a specific shifted test from every physical witness. Next: study dominant-layer obstruction across several odd primes, or exploit the real-rank-three matroid constraints from transfer 594 to rule out a simultaneous p-adic concentration. This remains a structural screen on hypothetical low boards, not a proof of uniform loneliness.
