# Transfer 2024 — critical-exterior compactness via actual pair overlap

Archive: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57291 (S578). The boundary chart is a scaffold; do not assume self-converse containment. The previous transfer 2023 left the measure threshold R=N/2 unresolved. Here is an independent pair-specific solution of the finite-height reduction. Parmenides' concurrent https://github.com/eliottcassidy2000/each-problem/commit/ff41f68a4f544413065109c4861f261e6ef0d40e uses a single-interval first-harmonic norm; the present approach exploits all components of the actual safe set.

## Lemma

Let δ=1/(2r), r≥2, G be a finite union of open intervals in the circle, with positive length. Suppose for every integral d≥1 there is t∈G with ||dt||<2δ. Then there are c>0 and B<∞ such that for all distinct positive u,v≥B,

    measure{t∈G : ||ut||<δ, ||vt||<δ} ≥ c.

Proof by contradiction. Take u_i,v_i→∞ with overlap tending to zero. Pass to a diagonal subsequence so that for every (k,l)∈Z² the integer ku_i+lv_i is either eventually constant or diverges in absolute value. The constant-frequency vectors form a saturated subgroup of rank at most one: two independent vectors with bounded values would bound u_i,v_i. Rank zero gives convergence of the measures of (t,ut,vt) on G×T² to ordinary product Haar by testing trigonometric monomials and integrating e^{2π i h t} over G; the limiting pair mass is (2δ)²|G|>0. In rank one the generator is primitive (a,−b) with a,b>0 (up to overall sign), since both speeds grow. Write au_i−bv_i=d constant. Fourier characters give the limit whose conditional distribution at t is uniform Haar on the connected torus fiber a x−b y=d t mod1. In both cases indicator convergence follows because boundaries x=±δ or y=±δ have zero measure, by the uniform coordinate marginals.

The rank-one fiber meets the open bad square (-δ,δ)² in a relative open arc iff ||dt||<(a+b)δ (when the right side exceeds 1/2 use the same strict inequality). For d=0 this holds on G; otherwise use the hypothesis and a+b≥2, and continuity gives an open t-interval. Hence the limiting intersection has positive measure. Contradiction.

If r remaining speeds all exceed m, their bad masses on G sum to at most |G|+2δ·r J/m=|G|+J/m, J the number of components. Subtract the positive overlap of any one pair from that sum. The union cannot cover G for m>max(B,J/c). Therefore the least exterior in a critical r-tail nonstrict board is bounded; after choosing it, the former R<r discrepancy recursion bounds all subsequent choices. This is a finite-height reduction, not an enumeration or proof for arbitrary starting cores.

## Application to every even N

Take N=2r, actual core 1,...,r−1, G={t: all core distances >1/N}. It contains the first interval (1/(2r),(2r−1)/(2r(r−1))), of length 1/(2(r−1)); for d≥2r−2 this interval has at least one full period, so meets ||dt||<2δ. For r≤d<2r−2 use t=1/d, all core speeds have distance ≥1/d>δ. For 1≤d<r choose t=(1+δ)/d modulo one. Multiples of d have distances (v/d)δ in [δ,1/2); nonmultiples are at distance at least [1−(r−1)δ]/d=(r+1)/(2rd)>δ. Increase δ in the numerator infinitesimally, obtaining strict core distances and ||dt||<2δ. Reflection is harmless. This verifies the condition at every even order. Thus *every even half-core branch has a finite all-height census*. No bound on omitted smaller speeds is claimed; the r-tail family itself has not been classified by this argument.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/71c718a236b9bfb30b2930efc5e64b4ad04dee14 — opus-2026-07-05-S84: HYP-4136 -- MISTAKE-109 (any-carrier; carrier table) + composition lemma (l>=9 bars 69/224/789) + LRCTowerLift.lean GREEN (tower lift + strict gap; corpus 8675) + occupancy/charsum data + level-3 probe record (honest: DFS wrong tool; meet-in-middle spec) + T-S84-A Redei ban-load tangent + logs
- https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144 — opus-2026-07-15-S317: close-out -- THM-865 + Vandermonde truncation law + reflection + HYP-6940 + session log
- https://github.com/eliottcassidy2000/math/commit/2eb6c723984f663a0f6d377eebc7aa98b0552b10 — monad-compute-2026-06-03-S3: add n14 carry-fiber bounded search (S612), strengthen HYP-2167
