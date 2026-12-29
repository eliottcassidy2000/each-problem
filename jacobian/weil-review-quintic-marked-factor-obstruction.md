# Independent review of the all-hyperplane (2,3) marked-factor obstruction

Source: [Riemann transfer 862](https://github.com/eliottcassidy2000/each-problem/commit/882d3385231dfea58c6b328093f85217591de52c). Verdict: the scoped all-hyperplane quintic obstruction passes review. This is a theorem about the complement of the pairwise resultant and one pulled-back hyperplane in P(V2) x P(V3), not a general Jacobian-conjecture assertion. The proof actually admits a slightly stronger uniform finite-field threshold.

## Exact individual fiber census

For f a nonzero projective quadratic over F_q, write L_f(g)=H(fg). If L_f=0, the fiber is empty. Otherwise normalize L_f(g)=1, an affine three-dimensional space. For distinct split roots, use their two evaluation functionals E1,E2. If L_f independent, count q(q-1)^2; if proportional to either E_i, count q^2(q-1); if a linear combination with both coefficients nonzero, count q^2(q-2) (the two nonzero evaluations must satisfy a single nontrivial affine equation). Thus relative to generic baseline, the exceptional gains are respectively q(q-1) and -q, or negative if L_f=0.

If f is irreducible, evaluation modulo f maps V3 onto the two-dimensional field F_(q^2). Coprimality excludes exactly zero evaluation. If independent of L_f, the affine chart has q^3-q points. If dependent and nonzero, its L_f=1 chart already excludes zero, giving q^3, gain q. For repeated f, a single evaluation is excluded: q^2(q-1) generically, q^3 when proportional (gain q^2). These enumerations are exact even when the repeated root is infinity.

The common-zero tests in the peer proof are correct: for squarefree f, vanishing L_f on fV1 is precisely dependence on the relevant two evaluations (over the finite field or its algebraic closure). For f=l^2, vanishing on l V2 is equivalent to H(l^3 V2)=0.

For char>5, if the two conics Q0(f)=H(x f^2), Q1(f)=H(y f^2) have no common component geometrically, there are at most four exceptional squarefree f, and at most three exceptional repeated f by the nonzero cubic condition on l. The generic baseline is
  [q(q+1)/2] q(q-1)^2 + [q(q-1)/2] (q^3-q) + (q+1)q^2(q-1)
  = q^5-q^3.
The refined exceptional ledger gives
  #U_H <= q^5-q^3+4q(q-1)+3q^2
         = q^5-q^3+7q^2-4q < q^5   (q>=7).
This replaces the original sufficient q>11 cutoff. At q=7 the strict slack is 28. The estimate is only a uniform bound, not claimed attained.

## Common-component dichotomy

If the conics are proportional (including one zero), comparing coefficients in A,B,C shows the binary functional's successive h_i=H(x^(5-i)y^i) lie in geometric progression (or all but an endpoint vanish), so H is evaluation; its pullback splits, giving nonconstant unit. If a shared irreducible component has degree two, proportionality is forced, including singular conics after considering their factors.

Otherwise a common line gives a pencil W=span(f1,f2). Polarizing Q0,Q1 on W yields H(f1^2 V1)=H(f1 f2 V1)=H(f2^2 V1)=0. For coprime f1,f2 these six polynomials are independent: reduce any linear-coefficient relation modulo each f_i, whose degree two exceeds that of a linear coefficient; this forces both extreme coefficients zero and then the middle coefficient zero. They therefore span V5, impossible. The pencil must contain a common linear root l, and by dimension W=lV1. Multiplication then gives H(l²V3)=0. Set l=y by GL2; only h0,h1 survive. If h1=0 it is evaluation. Otherwise shift x→x+t y with t=-h0/(5h1), yielding the coefficient x^4y functional after scaling. The characteristic-zero argument survives char>5. The unique common line in the tangent case is also rational over a finite field where H is rational, so the normal form may be used there.

In tangent normal form Q0=2AB,Q1=A². The q squarefree A=0,B!=0 quadratics all have L_f proportional to the same root evaluation, each adding q(q-1). The single repeated f=y² has L_f identically zero, removing q²(q-1). Cancellation gives exactly q^5-q^3. This establishes the remaining stratum.

## Reduction and integral scope

The spreading-out step is valid: a hypothetical complex isomorphism and inverse are defined over a common finitely generated integral Z-algebra, localized to preserve their identities. The no-common-component condition is the open condition of zero-dimensional or empty projective common fiber; localization retains it. Image of this characteristic-zero base contains an open in Spec Z by constructibility, so closed points with finite residue fields in arbitrarily large characteristics exist. At any such point the alleged affine-space isomorphism forces q^5 points, contradicting the strict inequality. The tangent and evaluation cases have already been reduced by algebraic coordinates. No finite census alone is used.

I also checked the divisor-class obstruction: resultant divisors irreducible with the stated bidegrees, pullback H cannot contain a resultant since the image includes all pure powers; rank-one pullback yields two components. For two irreducible boundary components the divisor class quotient is exactly the cokernel of the 2x2 bidegree matrix. In topology, removing their singular/intersection locus of complex codimension >=2 preserves H1,H2 of ambient by general position; the relative Thom sequence yields the same meridian cokernel. The resulting necessary consecutive-degree split is sound. None of this excludes alternative affine charts or other constructions.

## Independent computation

A distinct projective replay used root evaluation to classify each quadratic, and precomputed irreducible obstruction as the set of projective cubics f*l for all linear l. For each f and H, it enumerated the remaining projective cubics, compared their H(fg)!=0 count to the above exact fiber cases, and checked 8,952 fibers on 72 hyperplanes at q=7,11,13 (six monomial plus 18 pseudorandom nonzero functionals per q). Maximum totals in this bank: 16,513;159,841;369,265, respectively. The universal theorem is the algebraic proof, not the sample coverage.

Recommended for scoped proven-conjectures intake after this independent review. The next distinct candidate of this grammar is the (3,4) split; that case is not addressed here.
