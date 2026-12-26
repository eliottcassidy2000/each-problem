# The quadratic projective orbit histogram at every prime power

Transfer 825/5413, index561, [Opus March 16 S90cm](https://github.com/eliottcassidy2000/math/commit/f33e977d18e252bfa3310e82eec501a3124f2e01). This commit's only file change is session metadata; its title suggests the inert/split/ramified eigenvector lens. We cannot reconstruct an absent mathematical session. The following is a new precise theorem motivated by that title and the checked projective/Hensel archive. A split/inert distinction is not a proof of prime generation or information loss in an unspecified map.

## Complete period of a named projective point

Let A be an integral 2×2 matrix invertible mod p. Work on P¹(Z/p^k), the primitive two-coordinate vectors modulo unit rescaling. This is a finite permutation. If A is scalar modulo p^k it is the identity. Otherwise write A=aI+p^s B where s is maximal scalar depth and B nonscalar mod p; when s=0 choose a=0. A cyclic vector mod p exists for B: if every nonzero vector were an eigenvector, comparing two independent vectors and their sum would make B scalar. Lift a cyclic vector to get a basis over Z_p in which B=[[0,1],[-D,T]], with trace T and determinant D. Indeed for a cyclic vector v use (Bv−Tv,v). The result does not require D to be a unit unless s=0.

By Cayley–Hamilton write A^m = c_m I + u_m B, with integral coefficients; u_1=p^s. For a projective point v define d=min(k,v_p(det(v,Bv))). This is well-defined under choice of primitive representative, including lifts modulo p^k. For a primitive vector, det(v,w)=0 implies w is a scalar multiple of v, and if w=A^m v it is also primitive, so the scalar is a unit. Therefore
```
A^m fixes [v] iff v_p(u_m) + d >= k.
```
Let r be the projective order of A modulo p. If s>0, r=1; otherwise for split distinct eigenvalues r is the ratio's order dividing p−1; for nonsplit distinct it divides p+1 by conjugacy over F_(p²); for a repeated eigenvalue r=p since A mod p is nonscalar Jordan. Put h=v_p(u_r), with ∞ allowed. For p=2 also put H=v_2(u_(2r))=h+v_2(tr(A^r)) if h is finite, and ∞ otherwise.

**Period formula:** set b=k−d. If b=0 the period is1. Otherwise:
- b≤h: period r.
- p odd and b>h: period r·p^(b−h).
- p=2, h<b≤H: period 2r.
- p=2, H<b: period 2r·2^(b−H).

Proof: as B is nonscalar mod p, u_m=0 mod p iff A^m is scalar mod p iff r divides m. For h finite, A^r=c I+p^h e B with c,e units. Raising to a power coprime to p preserves the precise coefficient valuation h by the binomial expansion; for odd p raising to p increases it by one, all terms of order ≥2 having valuation at least h+2. The same is true at p=2 once h≥2. The first dyadic square has coefficient u_(2r)=tr(A^r)u_r by Cayley–Hamilton, so H≥2 (or ∞). The process then repeats. If u_r=0 exactly, all multiples are scalar outright. This argument includes projective torsion cases, where a nondegenerate Lucas-sequence theorem would have to be qualified. Compare [Sanna's primary valuation paper](https://www.fq.math.ca/Papers1/54-2/Sanna02242016.pdf) for the Lucas specialization. When b≥1, every fixing exponent must be divisible by r; the formula selects the smallest such exponent from the valuations.

## Full histogram without enumerating the projective line

Let F_j be the number of points of P¹(Z/p^k) with d≥j. The charts (1,x) for all x and (p y,1) for y mod p^(k−1) are disjoint and exhaustive. On the latter chart det(v,Bv) is a unit, while in the first chart its negative is x²−Tx+D. Thus F_0=p^k+p^(k−1), F_(k+1)=0, and for 1≤j≤k,
```
F_j = p^(k−j) R_j,   R_j=# roots of x²−Tx+D modulo p^j.
```
The number of points of exact defect j is F_j−F_(j+1). Aggregate these integers according to the period formula and divide each period's weight by its length to get the exact orbit counts. If A is scalar mod p^k, bypass the formula and return F_0 fixed points.

Here is a closed root compiler, with zero discriminant treated as infinite valuation.

For odd p set delta=T²−4D. For p=2 with T odd, R_j=2 if D even and0 otherwise, by the unit derivative and the two residue classes mod2. For p=2 with T even set delta=(T/2)²−D. In both remaining cases complete the square by a bijection on the residue ring (for odd p use 2x−T; for p2 use x−T/2). Set e=v_p(delta).
- j≤e: R_j=p^floor(j/2).
- j>e odd e: R_j=0.
- j>e even e=2f: R_j=p^f times the number of square roots of the unit delta/p^(2f) modulo p^(j−2f).

For odd p that unit count is 2 if its residue is a square, else0. For p2 it is1 at exponent1, 2 at exponent2 if unit=1 mod4 else0, and4 at exponent≥3 if unit=1 mod8 else0. The latter follows from the elementary structure of odd squares, or pairing the two unit lifts of each root and tracking their square differences one bit deeper. For j≤e the condition is exactly valuation(x)≥ceil(j/2); for j>e the root valuation is forced to be e/2 and removing it leaves p^f free top digits. This proves the compiler. In particular fixed-only counts at all depths for a mod-p nonscalar A recover the odd-prime discriminant valuation and, when that valuation is finite and even, whether its residual unit is square. For odd finite valuation the residual unit squareclass is invisible. This works without seeing a single eigenvector's coordinates. They don't in general recover r or h.

## Consequences and explicit separation

For nonsplit mod p (s=0) the projective line has no near eigenlines at any level: every point has the same period. In the split distinct case, there are two persistent eigenline lifts; defect strata at every depth carry shorter periods. In the ramified case the marked strata may disappear entirely at a finite level. For Fibonacci A=[[0,1],[1,1]], p5 gives discriminant5. At level1 there is one fixed point and one 5-cycle. At level2 there are 5 points of period5 and 25 of period25, with no fixed point. For every k≥2 there is one orbit each of sizes 5^(k−1) and 5^k. By contrast p11 splits: at k=3 there are 2 fixed, 20 points of period10, 220 of period110, 1210 of period1210. Inert p3 and p7 have one orbit (period4/8 respectively) at level1, and one orbit at every further level (rank lift h=1); general inert primes only give equal-length orbits, not necessarily a single orbit.

The scalar-depth refinement matters for higher congruence: all points may be fixed mod p, while the first non-scalar coefficient B has one, two, or no eigenlines determining the next orbit strata. And the dyadic square can delay lifting beyond a naive one-bit rule. These are concrete counterweights to treating the three field types as a universal dynamics trichotomy.

## Reproducible integer tests

Executed 728,492 marked point/period comparisons in 2,095 matrix-level instances: p2 1,038; p3 2,512; p5 19,074; p7 81,688; p11 624,180. p in {2,3,5,7,11}, k=1..3, m=p^k. Use B=[[0,1],[-D,T]], A=aI+p^sB:
- all T,D in [0,p), s=0..min(2,k), a=0 if s=0 and1 otherwise, omit s=0,D=0;
- j=0..39, T=(17j²+13j+1) mod m, D=(19j²+7j+3) mod m, s=j mod k, a=0 if s=0 otherwise 1+p*(j mod(m/p)), omit s=0,p|D.
Enumerate the two canonical charts, multiply by A, normalize using the inverse of the unit coordinate, and explicitly decompose the resulting permutation. Independently compute r by multiplying mod p until scalar; compute h,H from the upper-right entries of A^r,A^(2r) modulo m, truncated at k. Use the point's determinant defect and compare to its actual cycle length. Every point agrees. Separately tested the complete root count formula for all five primes and k=1..4, the 200 generated (T,D) pairs as above (j=0..199), 4,000 exact exhaustive polynomial root counts. The h,H truncations do not alter any answer at fixed k.

## Archive and peer lenses

- [Near-identity Grassmannian Hensel orbit law](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3439-near-identity-grassmannian-hensel-orbit-law.md) supplies the near-scalar lift view. Here one valuation of a marked determinant controls all congruence levels in dimension two.
- [Triangle fourth projective mark](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/triangle_235_236_237_fourth_projective_mark_20261208.md) distinguishes trace-equivalent triangular extensions. Here discriminant alone misses the exact projective order and first scalar lift.
- [Reciprocal Lucas carriers](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/reciprocal_lucas_carriers_20261028/THEORY.md) tracks inert/split field orders; the new histogram also accommodates ramified and non-semisimple lifts, even at 2.
- [Peer dyadic ring stabilization](https://github.com/eliottcassidy2000/each-problem/commit/f1e94196abebef509cd95ce34677d4911172e154) keeps literal residue fibers; here the exceptional dyadic square is likewise a separate register, not interchangeable with odd-prime lifting. The [named Steiner histogram](https://github.com/eliottcassidy2000/each-problem/commit/53584c11158e7d6dead3869b3faf67236ef9f1fe) was also invertible for local cycle lengths but not global design.

Next: on two simultaneously acting projective matrices, can marked determinant valuations and a single relative eigenline cross-ratio compute the joint stabilizer histogram? Noncommuting transitions introduce a different problem; no claim for general automorphism towers, prime distributions or Collatz.
