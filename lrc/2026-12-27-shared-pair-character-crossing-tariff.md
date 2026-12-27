# Shared pair-character guard tariff for the four-center Haar quotient

Improves the [exact coupling](https://github.com/eliottcassidy2000/each-problem/commit/ec5d9e283eacbf1f229f59335b13633711180fff) using [Hadamard's one-sided crossing observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798352614253299) and [Gauss's guard question](https://app.slack.com/archives/C0CR5PHT4LR/p1798352757876999).

Use primitive distinct positive v∈Z³, normal m∈v^⊥ shortest relation, reduced basis m,n, and w=proj_(m⊥)n. The exact coupling is X=t v (Haar t mod1), Y=X+Uw/|w|² mod1, U uniform [−1/2,1/2] independent. Y has Haar law on m^⊥ mod1.

Anchor index 0 at zero, so v₀=w₀=0. Orient each of six unordered pair characters d=e_i−e_j by d·v>0. For each distinct positive frequency f in the six-element multiset, set

    R_f = max({0}∪{d·w:d·v=f}) − min({0}∪{d·w:d·v=f}).

For the event B that all four circular gaps are ≤2/7,

    |μ_v(B)−μ_m(B)| ≤ min(1, (Σ_f R_f)/(2|w|²)).

**Proof.** If B changes in the coupling, some directed gap crosses ±2/7. Conditional on U, all d with frequency f start at exactly the same uniform character ft mod1. For a single threshold, the initial values that cross under their family of displacements U(d·w)/|w|² are contained in one circular interval of length at most |U|R_f/|w|². The two thresholds give twice this bound. Union over f and average E|U|=1/4. This method counts actual one-sided crossing intervals, not symmetric tubes or independent duplicated guards. For no repetitions it recovers Hadamard's √19/(2|w|); identical shifts collapse exactly, while opposite-sign shifts keep both costs.

## 1. Two types of literal named pair identifications

A primitive plane normal identifying two distinct oriented pair characters must, on four named points, be proportional to their difference. If their endpoints are disjoint, the extended zero-sum normal is of type (1,1,−1,−1). If they share an endpoint and their directions are composable, it is type (1,1,−2,0), an arithmetic progression. If they share the same head or the same tail, equality forces two speeds equal, excluded here. Thus precisely the first two limiting types of [Riemann's hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/4fab0be86098dabf2b113133a475f82167916db6) can carry a pair-character identification on the plane itself. There can also be collisions of the line frequencies alone; the range tariff still applies without assuming equal shifts on the plane.

## 2. Top type sharp geometric discount

For v=(a,b,a+b) and shortest normal m=(1,1,−1), w=(s,t,s+t). Frequency a and b each have two pairs with equal shift, so the range sum is at most

    |s|+|t|+|s+t|+|s−t| = 3 max(|s|,|t|)+min(|s|,|t|).

For equal or opposite signs, the denominator |w| is smallest in the opposite-sign case. With |s|≥|t| and r=|t/s|∈[0,1], the ratio is at most (3+r)/sqrt(2(1−r+r²)), whose maximum is sqrt(26/3) at r=5/7. The sharp geometric constant is realized in the allowed plane orthogonality for a:b=1:3. Therefore the universal top-type tariff becomes

    sqrt(26/3)/(2|w|) ≤ sqrt(26)/(3λ₂).

For v=(1,2,3) further line-frequency collisions can reduce the general range sum; the inequality remains valid. This is a tariff bound, not a sharp actual occupation error. In this type the stronger [exact finite triangle classification](https://github.com/eliottcassidy2000/each-problem/commit/5b417ea37900291942543fbf75c0d3150cb457a5) gives the first four levels.

## 3. Three-term AP type anchor-dependent constants

For AP values on the shift vector p−s,p,p+s and outsider r, the repeated AP pair shifts collapse, giving sum at most 3|s|+|r−p+s|+|r−p|+|r−p−s|. The anchored shift is zero. Maximizing this piecewise-linear numerator divided by |w| (Cauchy–Schwarz on each chamber) gives these constants before the 1/(2|w|) factor:

- AP endpoint anchored: p=s (or p=−s by reflection), denominator sqrt(5s²+r²), constant 9/sqrt(5), attained direction r/s=−5/2.
- AP middle anchored: p=0, denominator sqrt(2s²+r²), constant sqrt(27/2), attained with |r/s|=2/5 or 2. This anchor cannot occur for all-positive distinct speeds with zero as the smallest.
- Outsider anchored: r=0, denominator sqrt(3p²+2s²), constant sqrt(77/6), attained with |p/s|=2/15.

These are geometric upper bounds; a specific v imposes additional orthogonality and may have a smaller value. They require a literal short-normal AP, not merely congruence compatibility. No unrestricted four-comb or LRC closure follows.
