# A fixed-disk quantitative interface for the abelian BSD leading coefficient

30 Dec 2026. The missing analytic bound for rank-two final twists can be expressed using the actual synthetic L-function source's locally integrable potential, rather than a global functional equation that the source does not claim. Sources: [full BSD over number fields, Theorem 1.1](https://github.com/openai/math/tree/main/preprints/The-Birch-and-Swinnerton-Dyer-conjecture-for-abelian-varieties-over-number-fields-December-25-2026) and [Synthetic arithmetic cohomology IV, Euler product formula, Definition Section potential and curvature, Proposition Fixed arithmetic systems](https://github.com/openai/math/tree/main/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026). Work after the restriction of scalars to an abelian variety B/Q of dimension g, so L(B,s)=L(A/K,s).

## 1. A fixed disk lies in the actual chart

Write z=s−1. The source has O=phi(Re t>1/2), phi(t)=t−1+sqrt(1+t)−sqrt(2). For |t−1|=1/4 put u=t−1. We have |sqrt(2+u)−sqrt(2)|<=|u|/sqrt(2) (principal root has positive real part). Thus R=1/16 satisfies |sqrt(2+u)−sqrt(2)|+R<1/4. Rouché applied to u+sqrt(2+u)−sqrt(2)−z shows that the closed disk B_R at zero lies in O. This radius does not need to be shrunk depending on A.

The restored potential in the source is P=Phi/2−log|D_S|, Phi=sum_{j>=1}(-1)^(j+1)u_j, D_S=product of the omitted inverse Euler factors. It has a harmonic representative off a finite set, a signed curvature measure, and near z=0 the regular part is log L^* where L^*=L^(r)(B,1)/r!>0:
   P(z)=r log|z|+log L^*+o(1).
For the finite bad/omitted Euler factors the roots of Frobenius occurring in the source have modulus at most sqrt(p), so on |z|<=R each factor |1−alpha p^(-1-z)|>=1−p^(-7/16). Hence −log|D_S|<=4g|S_fin|, since there are at most 2g local roots and −log(1−2^(-7/16))<2. The exact finite products could also be used.

## 2. The weighted punctured-disk cohomology budget

Put mu=(2pi)^(-1) Delta P, and nu=mu−r delta_0. This is a finite signed atomic measure on B_R, with no mass at zero by the source's regular local germ; take a slightly larger disk inside O if needed for boundary distribution formulas. Denote its negative part by nu_minus. Define
   M = integral_{B_R} sum_j |u_j(z)| d²z,
   W = sum_{k>=0} nu_minus({0<|z|<=R 2^(-k)}).
These are actual geometric integrals/counts; M is finite by the local L1 convergence of the determinant expansion, and W is finite by finite exceptional support away from zero. Neither finiteness assertion by itself gives a PR bound in the input.

Under the source's curvature formula, W can be upper-bounded by the appropriate signed negative-length counts of the recurrence cohomology on concentric disks with the central atom removed; it is not the total mass alone.

**Claim.** log L^* <= 128 M + 4g|S_fin| + 4r + W.

Proof: remove the central atom and put Q(z)=P(z)−r log|z|. Subtract from Q the finite potential sum over all noncentral atoms in B_R, using each atom a with signed weight nu(a) times log|z-a|. The difference is harmonic on B_R; boundary atoms can be omitted or included since their mean correction below is zero. For 0<|a|<R direct integration of circle means gives
   mean_disk(log|z-a|)−log|a|
      = log(R/|a|)−1/2+|a|²/(2R²) = w_R(a).
Indeed the circle mean at radius t is log max(t,|a|), then integrate with radial density 2t/R². The nonnegative weight w_R(a) is <=log(R/|a|). By the harmonic mean-value property,
   log L^* = Q(0)
      = (1/pi R²) integral_{B_R} Q
          − integral_{B_R punctured} w_R(a) d nu(a).
Drop positive atoms, bound each negative atom's log weight by log(2) times the number of dyadic disks R2^(-k) which contain it (including k=0). This gives <= W for the negative correction. For the remaining integral use P<=1/2 sum|u_j|+4g|S_fin|, disk mean(log|z|)=log R−1/2, 1/(2pi R²)<128 and −log R+1/2<4. QED.

This replaces a requested pointwise central-disk supremum/inverse-pivot cap by TWO scalar quantitative inputs at a fixed absolute radius: an absolute L1 determinant-module budget and a punctured negative-curvature dyadic occupancy budget. They are tailored to the actual source's two assertions. If those budgets and the finite S bank have primitive-recursive caps in the supplied curve/abelian presentations, L^* has a PR cap (e.g. 3^(ceil(right side)+1)). Then the full BSD formula with separately bounded period lower estimate, torsion and polarization degree leads to the rank-two Eisenstein seed bound [d1c14026](https://github.com/eliottcassidy2000/each-problem/commit/d1c14026e718bb49d6bbdc69955cf06d3cec50d3).

## 3. Why the second budget is essential

The elementary countermodel
   P_epsilon(z)=r log|z|−log|z−epsilon|, 0<epsilon<R/2,
has uniformly bounded absolute area norm on B_R, fixed central mass r, one negative noncentral atom of mass 1, and regular value at zero −log epsilon tending to infinity. Uniform L1 bounds and a bound on the number and total mass of exceptional points are thus insufficient. The new weighted occupancy W detects exactly the missing near-central pole distance. A qualitative local analyticity disk, or an eventually-small-truncation statement without a complexity bound, does not price this distance. Conversely if the regular potential is known to have no negative noncentral atoms in the fixed disk, the W budget is zero and the L1 cap alone suffices.

The source's Fixed arithmetic systems proposition supplies absolute local L1 summability and an asymptotic polynomial growth bound with constants/levels allowed to depend on S, and finite harmonic exceptional support. It does not as written supply the required primitive-recursive M and W budgets. This is a precise source-level reduction of the remaining analytic seed task, not a claim to have supplied the missing quantitative synthetic cohomology estimates, a functional equation, or an unconditional positive witness bound.

Archive parallels: [actual curvature loss versus marked norm](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [dyadic weighted boundary rather than scalar count](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [boundary surviving integral detector](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The negative-curvature dyadic count is an actual marked logarithmic height, not simply an unweighted norm budget.
