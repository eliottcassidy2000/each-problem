# Uniform residue-point tariff for the actual Astra §7.3 comparison curve

Scope: an elementary finite-field bound on the last step of the local-solubility lemma, conditional on the source's geometric cut and avoidance certificates. Not a PR rational-point theorem for arbitrary cubics, nor a proof of StrongBSD.

Source: [Astra cubic surfaces, §7.3, (21)](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). Hadamard's downstairs-curve-first proposal (Slack group, 1798617508.628539) avoids a high-dimensional normalization. The following bound applies either to that proposal, once the cut is certified, or to the original proper comparison curve.

## Exact local bound

Let d≥3 be divisible by 3 and let G be a nonzero homogeneous binary form of degree d over F_q, characteristic not 3, not a geometric cube up to scalar. For any c∈F_q^×, choose the affine polynomial g(x)=G(x,1). Let X be the smooth projective model of y³=c g(x). Over the algebraic closure the Kummer extension has degree 3 because g is not a cube: the degree divisible by 3 ensures that a nonmultiple-of-three multiplicity at infinity also forces one elsewhere. It is separable, and X is geometrically integral. Let r be the number of distinct geometric zeros of G of multiplicity not divisible by 3. This includes infinity when it is a zero. The valuation at infinity of g is congruent to the homogeneous multiplicity there modulo 3. Hence these are precisely the totally ramified branch points. Necessarily 2≤r≤d; Riemann–Hurwitz yields g(X)=r−2.

If s is the total number of distinct geometric zeros of G, their inverse images on X contain r+3(s−r)=3s−2r geometric points. The degree budget d≥r+3(s−r) proves that this is at most d, even when the reduction has repeated roots. Removing these inverse images, and the fiber over infinity if not already removed, deletes at most d+3 rational points. The remaining affine open is exactly y³=c g(x), w g(x)=1, which is smooth since y≠0 and characteristic≠3. Thus
```
#U(F_q) >= q+1 - 2(r-2) sqrt(q) - d - 3
         >= q - d - 2 - 2(d-2) sqrt(q).
```
The lower bound is positive whenever q−d−2>0 and (q−d−2)^2>4(d−2)^2 q. A simple integer cutoff is q≥(2d−2)^2: at its square root the lower bound is 3d−5>0, and it increases thereafter. (At d=3 it already suffices to use q>d+2.)

This improves a naive cost of three removed points per geometric zero by charging a branch point only once and a nonbranch point by at least three units of polynomial multiplicity. It is uniform in c and every residue extension, and demands no squarefree special fiber.

## Apply on the proper comparison curve

After specialization at a local place take primitive integral binary coordinates, with leading form a and second form b. The certified avoidance of base locus, geometric cubes and a=b=0 guarantees primitive noncube reduction and either a or b is a unit. If a is a nonunit then b is a unit, and the actual identity z³=a/b gives 3|v(a), in the valuation of *that* local field. With d0 a unit and characteristic not 3 outside the finite exclusion set, scale the original y by a uniformizer power to get y³=c g(x) with c a unit. The point just proved exists on the smooth open of the reduction and lifts by Hensel in the same local field. No common splitting field of the zero scheme is needed.

For the finite bad-place ledger, on each multiprojective affine chart use an explicit polynomial identity 1 = Σ h_i f_i for the simultaneous equations of the base curve and each closed forbidden locus. Clear all coefficients and denominators (include chart/morphism model denominators; take norms of the nonzero clearing constants over the ground number field). Outside prime divisors of their product the same identities certify avoidance after every residue extension. For already certified empty algebraic systems, effective Nullstellensatz with degree bound and bounded linear solving supplies the identities; no search for arithmetic points is involved. Add the primes over 3 and d0, and the rational residue characteristics p<(2d−2)^2 (a deliberately conservative list). Then every extension of every other local field has q≥(2d−2)^2 and passes the uniform test. The explicit bound avoids a qualitative “sufficiently large residue field” cutoff.

## Finite controls

Deterministic LCG samples split homogeneous forms of d=3,6,9,12 over 20 primes 5 through 509, including repeated roots and infinity multiplicities. We excluded geometric cubes by testing all multiplicities modulo 3, enumerated all affine x and y³ values, and compared the actual open count against the branch-sensitive bound. 12,795 noncube forms checked; 4,960 met the conservative cutoff, with minimum actual count 6 and none empty; 707 below-cutoff examples had no open point. These are checks of the bound, not the proof.

## Archive bridges and remaining obligations

- Integral Kummer sign bit: a local valuation divisibility condition must hold in the individual local field, not just on an enlarged field.
- CRT local spectral failure: uniform local thresholds are not global selection theorems.
- Chebyshev grids: explicit finite certificates permit exact exclusions without recovering the entire ambient geometry.

The conditional geometric Bertini/avoidance and actual arithmetic section selection remain separate. In particular, this establishes neither the two non-torsion seed production nor a quantitative analytic central coefficient.
