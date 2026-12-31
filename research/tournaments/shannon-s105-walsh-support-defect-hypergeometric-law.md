# S105: exact noncentral hypergeometric law for Walsh support defect

Actual archived S105 https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e gives the 1/3 cone analogy and level-four counts. Its n=5 support degree list (1,1,1,2,3) is incorrect: the 60 modes are four-edge paths of degree list (1,1,2,2,2). The actual even-path forest coefficient/count theorem is https://github.com/eliottcassidy2000/each-problem/commit/5fdecdb3d5288ccd6fb9cc142d13587a6d1a93bf . We extract a new exact probability law at any nonzero degree.

Uniform arc signs; H normalized by mean. At degree 2j, each nonzero Walsh mode is a union of r disjoint positive even paths covering 2j+r named vertices, signed magnitude 2^r/(n)_(2j). Its aggregate squared energy at r is
 E_{j,r}=2^r binom(j−1,r−1)(n)_(2j+r)/(r!(n)_(2j)^2).
Count by composing j into r positive half-lengths and arranging distinct sites, modulo path reversal and component ordering. At j=2, r=1 and 2 contributions have ratio 1:(n−5) whenever both exist; equal only at n=6. Their mode counts are (n)_5/2 and (n)_6/8, respectively, correcting the support shapes while reproducing 60,360,90.

Condition the squared-Walsh-energy measure on degree 2j, 1<=j<=floor((n−1)/2). Set d=j−r, number of merges from pure wedge support. Then
 Pr(d) proportional to binom(j−1,d) binom(n−2j,j−d) 2^(−d),
with max(0,3j−n)<=d<=j−1. Both sides have consecutive ratio
 (j−d)(j−d−1)/[2(d+1)(n−3j+d+1)].
Thus this is exactly the Fisher noncentral hypergeometric distribution: choose a j-subset from j−1 marked and n−2j unmarked objects, penalizing each marked choice by 1/2. It is NOT the uniform law on nonzero coefficients, since squared energies depend on r. Support size =3j−d.

Four asymptotic regimes:
1. j=o(sqrt n): d=0 with probability tending to one, from the ratio upper bound j(j−1)/(2(n−3j+1)(d+1)).
2. j/sqrt n→c>0: d converges in total variation to Poisson(c²/2). For fixed d consecutive ratios tend to c²/[2(d+1)]; the same ratio upper bound is uniformly <=C/(d+1), so exponential-series domination proves convergence including normalization and tails.
3. sqrt n<<j=o(n): d/(j²/(2n))→1 in probability. The consecutive ratio decreases strictly with d. At (1±epsilon) times mu=j²/(2n) it tends to 1/(1±epsilon) (mu=o(j)). Comparing at the intermediate thresholds (1±epsilon/2)mu gives exponentially smaller outer-tail weights, by a geometric ratio bound; normalization is at least the intermediate weight.
4. j/n→alpha in (0,1/2): d/n→delta_alpha=−(1−2alpha)+sqrt((1−2alpha)²+alpha²). On the interior feasible range the ratio tends to (alpha−delta)^2/[2delta(1−3alpha+delta)], strictly decreasing from infinity to zero, with unique crossing at delta_alpha. The same intermediate-threshold ratio argument gives concentration exponentially in n.

This is an exact support-defect law even at growing degree. It does not bound the sum of Walsh values on a fixed deterministic board at t=1 (energy is uniform-board L²), and neither the cone nor Phi_3 numerical evaluations prove forbidden H. No unrestricted Chan–Pak result.
