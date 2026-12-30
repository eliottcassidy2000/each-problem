# Smooth cubic surface Picard-degree gate: constructive coprime zero-cycle

2026-12-30. Supplemental cubic witness session. This is an unconditional scoped positive-witness theorem for smooth cubic surfaces, independent of the central higher-abelian L-value. It uses the already compiled 27-line, tritangent and supplied-cycle descent banks. It is not a claim for every Galois action.

## Theorem
Let X/Q be a smooth cubic surface, H the anticanonical hyperplane class. If the invariant geometric Picard lattice Pic(X_bar)^G contains D with D.H not divisible by 3, then a primitive-recursive procedure, on the supplied cubic equations, finds an actual rational zero-cycle of degree prime to 3. Consequently the previously compiled supplied-cycle Cassels–Swinnerton-Dyer/Voisin descent gives an actual rational point; the conjugate-secant affine escape gives a point off any specified rational hyperplane. This recognizes a finite Galois-lattice gate, not a mere orbit of one named line.

## 1. Detect D and compute comparison functions
Find the finite line algebra and its Galois permutations by the bounded line-grid/field compiler. The 27 lines generate Pic(X_bar) of rank 7, with integral relations and intersection pairing supplied by a six-skew-line marking. Exact Smith computations find an integral basis of invariant classes. The degree map D->D.H is integer linear, so if some class has degree prime to 3 then some basis vector does. Express it as a signed named-line divisor D, over the splitting field M. For every sigma in the finite Galois group, sigma(D)-D is principal. Find f_sigma realizing that divisor by the bounded line-jet comparisons. Their projective multiplication discrepancy
  c(sigma,tau)=f_sigma sigma(f_tau)/f_(sigma tau)
is constant in M*, because its divisor vanishes. This is the ordinary obstruction to descending O(D).

## 2. A degree-three actual zero-cycle kills the cube of that cocycle constructively
Choose a rational line in P^3 meeting X in three distinct geometric points, avoiding all the named lines on X. Generic such lines exist by Bertini/transverse incidence, and the finitely many algebraic conditions are recognized by effective elimination and a nonvanishing parameter grid. Its intersection Y is an actual finite etale algebra of degree 3 over Q. The values f_sigma along Y are units because their divisors are supported on the avoided named lines. Let
  h_sigma = Norm_(M tensor Q Y/M)(f_sigma|Y).
Taking norms in the projective discrepancy gives
  h_sigma sigma(h_tau)/h_(sigma tau) = c(sigma,tau)^3.
Thus the third-power coboundary is not just abstract Brauer restriction-corestriction: its actual one-cochain is a finite multiplication determinant. One may compute evaluations on bounded affine charts, or use the finite product algebra directly.

## 3. A shifted section determinant supplies the coprime power
For sufficiently large integer m, all higher cohomology of O(D+mH) vanishes. This m has a primitive-recursive bound: compute intersections with the 27 lines, and choose m large enough that D+(m+1)H has positive intersection with each line and positive self-intersection. The ample cone of a smooth cubic del Pezzo surface is the interior of the cone dual to its 27 exceptional curves (or use the standard effective line-bundle regularity bound), so this class is ample; Kodaira vanishing applies since K_X=-H. The numerical formulas are quadratic in m and explicit. Increase m by at most 2 to ensure
  r=chi(O(D+mH))=1+(D^2+(2m+1) D.H+3m(m+1))/2
is not divisible by 3. Indeed modulo 3 increasing m once adds D.H, a unit mod 3. Here r=h^0>0 for sufficiently large m.

Compute the actual r-dimensional section space over M by bounded homogeneous linear algebra. Let B be a product of tritangent-plane equations vanishing at least on the positive part of D, with degree b. The divisor div(B)-D is effective and supported on named lines. Sections of O(D+mH) are represented by A/B, where A is a degree-m+b ambient form vanishing to the specified orders along div(B)-D. Restriction of ambient forms is onto H^0(X,O(m+b)) by the standard hypersurface sequence. The finite line jets therefore give an actual basis, not just dimension.

The semilinear transformations on this space are A/B -> f_sigma sigma(A/B). Their matrices T_sigma satisfy
  T_sigma sigma(T_tau)=c(sigma,tau) T_(sigma tau).
Taking determinants gives
  det T_sigma sigma(det T_tau)/det T_(sigma tau) = c(sigma,tau)^r.
Since gcd(r,3)=1, choose integers u,v with 3u+rv=1. Then the cochain
  k_sigma=h_sigma^u (det T_sigma)^v
has coboundary exactly c. Dividing T_sigma by k_sigma removes the defect. This is constructive descent, and proves the invariant line-bundle class itself descends without solving a nonlinear global Brauer equation. The familiar period-index argument is now a finite determinant/value identity. Negative Bezout exponents are allowed since the determinants/norms used are nonzero.

## 4. Extract the actual coprime-degree cycle
The corrected semilinear action has an r-dimensional Q invariant space by elementary finite Galois descent. Solve its linear equations over Q using the known basis of M and the named automorphisms; choose a nonzero invariant section. It yields a rational effective divisor in class D+mH. Intersect it with a generic rational hyperplane meeting it properly, chosen by a bounded nonvanishing grid and explicit ideal calculation. The resulting actual finite intersection scheme has degree
    (D+mH).H = D.H+3m,
prime to 3. Keep multiplicities if the divisor is not reduced. This is a rational zero-cycle even if individual support points live in extensions of degrees divisible by 3: the total degree is prime to 3, so at least one component of the zero-cycle has a geometric field degree prime to 3. Its finite reduced/multiplicity algebra is obtained by the bounded trace-radical and residual methods. No rational-point assumption was used.

Feed that supplied zero-cycle to the classical constructive descent (https://github.com/eliottcassidy2000/each-problem/commit/ca13897605f395cb55a11f39a2e15c4a617dd6e4), and affine marking uses the bounded secant escape. The entire *recognized* Picard branch is an unconditional PR positive witness and hence YES decision.

## Scope
The hard smooth surfaces may have invariant lattice degree image 3Z (for instance the rank-one anticanonical invariant), and failure of this gate is NOT evidence of insolubility. No extra Galois group or Picard-degree property is presumed for an arbitrary smooth cubic. This proof uses classical del Pezzo ample cone, Kodaira, surface RR, finite Galois descent, CSD/Voisin and the previously bounded line and cycle compilers; it is not a proof in IΣ1. It may help explain why some Galois actions admit a purely algebraic extraction while the general common-twist rank-two seed remains hard.

Earlier bounded ingredients: 27-line principal relation compiler https://github.com/eliottcassidy2000/each-problem/commit/fdad164a787398a3923f14f56dbf8ade544a9d17 ; line field https://github.com/eliottcassidy2000/each-problem/commit/3b047a138676d215b82f2725ae64a6a4793b4ec5 ; finite descent from supplied cycle above. This is the cubic-surface analogue of the marked degree-one Picard determinant correction, with the degree-three complete intersection replacing an unpriced Brauer splitting field.
