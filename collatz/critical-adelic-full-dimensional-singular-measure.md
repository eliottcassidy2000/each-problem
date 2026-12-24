# The singular joint Collatz affine stationary law has full Hausdorff dimension two

2026-12-24. Follow [the critical joint stationary singularity theorem](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae), independently audited in the seminar, and [Ramanujan's critical real–ternary law](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/research/ramanujan-collatz-phase-tail-critical-adelic-density-dichotomy.md). Singularity does not mean thin dimension here.

**Theorem.** Let ν be the stationary probability of the common iid fair E/O affine system on G=R×Z_3. For the product metric max(|x−x'|, |y−y'|_3), every measurable set of positive ν mass has Hausdorff dimension 2. The measure is nevertheless singular with respect to product Haar measure. Thus it is a full-dimensional singular measure. This statement concerns Hausdorff dimension of a measure (in fact the lower Hausdorff dimension), not a claimed exact local-dimension limit or ordinary integer Collatz convergence.

## 1. Symbolic approximants retain entropy at all finite depths

Use backwards coding: for an iid word W of h bits with J odd maps, let F_W be the composition in the coding order. Write
```
F_W(z)=(3^J z+C_W)/2^h.
```
The tail variable has the same stationary law ν, independently of the first h bits. Denote its real coordinate by Y_h>=0. The coding gives the joint point
```
Z = (C_W/2^h,C_W/2^h) + (3^J/2^h) Z_tail,h.
```
Here the order convention does not matter for counting words (it merely reverses every chronological word).

For fixed h,J, no two distinct words have the same C_W: otherwise their affine maps and unique legal dyadic residue class agree, and a sufficiently large positive integer in that class has a unique deterministic ordinary path, forcing the words identical. Consequently each diagonal endpoint C/2^h arises from at most h+1 of the 2^h words, even if its reduced denominator is smaller than 2^h. This bound concerns exact arithmetic endpoints, not approximate real coincidences. Each word has probability 2^-h.

## 2. Coupled Frostman estimate

Let λ_R=ln2−(ln3)/2>0 and λ_3=(ln3)/2. The stationary real perpetuity has finite square-root moment (from the E/O contraction calculation in the [finite Fourier certificate](https://github.com/eliottcassidy2000/each-problem/commit/e6053a1129e2dc905f08f16168d106bd935df476)); alternatively use subadditivity of sqrt and the geometric bound E sqrt(A)=(sqrt(1/2)+sqrt(3/2))/2<1. Fix small ε>0 such that
```
c = λ_R−ε(1+ln3)>0,
(1/2−ε)ln3>c,
ln2>2c.
```
For each N retain the event G_N of symbolic tapes for which at every h>=N
```
|J/h−1/2|<=ε,   Y_h<=exp(ε h).
```
The strong law and the first Borel-Cantelli lemma give P(union_N G_N)=1: indeed P(Y_h>exp(ε h))<=E sqrt(Y_h) exp(−ε h/2), a summable bound. No independence of the moving tails is needed (their common distribution suffices). Let η_N be the pushforward subprobability of tapes in G_N. Its mass tends to one as N increases, and η_N<=ν.

Given a small metric ball B_r of radius r, choose h=ceil(log(1/r)/c)>=N. On G_N the coding tail has real size <=e^(−ch)<=r and ternary norm <=3^−J<=e^(−ch)<=r. Thus any tape in this G_N landing in B_r has its diagonal prefix endpoint C/2^h in a real interval of length at most 4r and in one ternary residue class modulo 3^k where k=ceil(log_3(1/r)). The integer C consequently lies in one progression mod3^k (2^h is a unit). Exact CRT gives at most
```
4r·2^h/3^k+1 <=4·2^h r²+1
```
distinct prefix endpoints in that enlarged ball. This is a joint rectangle count, not independent estimates for real and ternary marginals. Multiplicity <=h+1 now yields
```
η_N(B_r) <= (h+1) (4r²+2^-h)
          <=5(h+1) r²,
```
since ln2>2c. Hence for every γ<2 there is a constant K_(N,γ) with η_N(B_r)<=K_(N,γ) r^γ for all sufficiently small balls; the logarithmic factor h+1 is harmless.

By the elementary Frostman mass-distribution principle, every set of Hausdorff dimension less than 2 has η_N mass zero for every N. Monotone exhaustion by G_N gives ν mass zero for every such set. The ambient dimension is 2: bounded real intervals need O(r^-1) intervals and Z_3 needs O(r^-1) residue balls for a product cover, while product Haar measure gives the matching lower bound. This proves the claimed full-dimensional property.

The singularity theorem says there nevertheless exists a measurable Haar-null carrier of full ν mass. The present theorem shows that carrier cannot have Hausdorff dimension smaller than the ambient dimension. In fact every positive-mass subset has full dimension. On the compact diagonal quotient, the same statements follow by splitting G into local quotient charts; the projection is locally bi-Lipschitz (use neighborhoods of radius less than 1/3 and the real integer spacing). Countable projection charts send product-Haar-null sets to quotient-null sets. Thus the quotient stationary law itself is also full-dimensional singular, not merely non-Haar.

## 3. Biased and dependent drivers (scope)

If the binary symbols are any stationary ergodic process with odd frequency p in (0,ln2/ln3), the backward affine coding converges: joint multiplicative drift is negative in both coordinates, and the bounded translations give a convergent perpetuity. If its entropy rate h_sym is strictly less than ln2, the resulting measure is singular by a simpler volume cover. The Shannon–McMillan theorem bounds the number of typical h-prefix words by exp((h_sym+ε)h); a common compact input rectangle of large enough probability has images of Haar volume 2^−h times its original volume (the determinant is exactly 1/2 on either symbol). Tightness of the moving tail suffices; use bounded-tail truncations at each h, not independence. The union of those images has volume tending to zero and measure arbitrarily near 1, hence the law is singular. The unique stationary binary process of entropy rate ln2 is iid fair, where the affine join theorem supplies singularity at critical volume. This gives singularity for all stationary ergodic contracting binary drivers, although the full dimension proof above is only for iid fair coding. The p=0 all-even case is the point mass at zero.

No claim is made for p>=ln2/ln3, for noncontracting drivers, or for the full-dimensionality of arbitrary biased laws.

## Archive lenses
- [Critical Hausdorff gauge endpoint](https://github.com/eliottcassidy2000/math/commit/f813c3277c882d1352490c9816f33ab10efa0c05): the explicit r² log(1/r) mass bound keeps the dimension and the logarithmic loss separate.
- [Pell-bank Frostman detuning](https://github.com/eliottcassidy2000/math/commit/e368912a8ca9fbaaa181f5ecaf4b8425fc4e4dfa): retain equal-weight prefix cylinder masses and exact arc geometry.
- [Marked 3-adic phase carriers](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f): the same word must furnish the real and ternary address, not a product of unrelated samples.
- [Exact grid multiplicity spectrum](https://github.com/eliottcassidy2000/each-problem/commit/1061741583428c0ffd0d8ed133fb51b20f50617a) likewise separates threshold multiplicity from the geometry of an exact stratum. 
- [The no-log phase-minimum law](https://github.com/eliottcassidy2000/each-problem/commit/91699b4065885182e2c0773c0d5aaaaa98eef571) gives a sharper distinct-root probability for formal rational phase banks. This dimension theorem only needs the universal h+1 upper bound on endpoint multiplicity, not any unproved finite-scale density law.

The new conclusion is a rigorous entropy/geometry phenomenon of the ordinary affine maps on an adelic coding space. It does not show ordinary Collatz integer convergence or Turing completeness.
