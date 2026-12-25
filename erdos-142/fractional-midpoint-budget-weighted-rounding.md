# Weighted two-shore repair: rounding by the number of fractional midpoint centers

2026-12-25. Follow-up to [the two-center 4/3 gap](https://github.com/eliottcassidy2000/each-problem/commit/075a0756f53aa2e614e027594b5f1033d6e5e935) and [the unbounded-denominator construction](https://github.com/eliottcassidy2000/each-problem/commit/d2ba8bfd3fea553c9ae65e1a1c5a53193bfd438d). The repair LP has one variable for each site on the two shores and one for each removable old midpoint. Its constraints are x_l+x_r+z_c>=1 for literal conflicts (l,c,r); costs are arbitrary nonnegative weights.

**Result.** Given an optimal fractional solution with m strictly fractional center coordinates, the weighted integral cost is at most
```
min(3/2, 1/(1-(m/(m+1))^(m+1))) times LP for m>=1,
```
and equals LP if m=0. If there are k active centers, one can take m<=k-1 when k>=1. In particular the bounds for k=2,3,4,5 are 4/3, 27/19, 256/175, 3125/2101 respectively. No bound on the denominator of a vertex was used. The claimed sharpness below is for the scalar threshold analysis, not for the geometric integrality gap at k>=3.

First pay for all z=1 and disregard their covered edges. Let Y be the cost of the fractional shore variables. If Y=0, scaling at no shore cost covers all surviving edges without additional center deletions: their maximum z is strictly below 1, and weighted bipartite vertex cover is integral. For Y>0 divide remaining costs by Y, so the fractional shore cost is 1. Sort the strictly fractional center values z_1>=...>=z_m, with costs w_i; put z_(m+1)=0, a_i=1-z_i, and W_j=sum of the first j w_i. Delete centers 1,...,j and scale the shore vector by 1/a_(j+1). On every remaining edge its two shore entries then sum to at least 1. The weighted bipartite cover therefore costs at most 1/a_(j+1), giving a literal repair of cost at most W_j+1/a_(j+1). Equal z levels cause no problem because the argument permits deleting only part of a tie.

Put M=min over j=0,...,m of those upper bounds. Then M>=1, a_1<=1/M and W_j>=(M-1/a_(j+1))_+. The fractional center cost obeys
```
sum_i w_i z_i = sum_j W_j(a_(j+1)-a_j)
 >= sum_j (M-1/b_(j+1))(b_(j+1)-b_j)
 = M-1-m+sum_j b_j/b_(j+1)
 >= M-1-m+m M^(-1/m),
```
where b_i=max(a_i,1/M). For any positive coefficient the clipping only shortens the interval; for a zero coefficient it contributes nothing. The last inequality is AM–GM because the product of b_j/b_(j+1) is 1/M. The ratio is therefore at most M/(M-m+m M^(-1/m)). Its maximum on M>=1 occurs at M=((m+1)/m)^m, by differentiating the reciprocal. The geometric ledger b_j=M^(-(m+1-j)/m), W_j=M-1/b_(j+1) attains equality in this scalar optimization, not necessarily in any graph.

For the 3/2 cap, take t uniform on [0,1/3], then uniformly permute the three thresholds (t,t+1/3,2/3-2t) over left, centers and right. They sum to one, and each individual threshold is uniform on [0,2/3]. Select variables at least their part's threshold; every edge is hit and expected cost is at most 3/2 of fractional. Fixed z=1 costs preserve either multiplicative bound.

To bound m, choose a vertex optimum in the original unbounded nonnegative shore coordinates and bounded center coordinates (one exists by pointedness and attainment; clipping coordinates to one shows attainment). In variables r_i=1-z_i the edge constraints are homogeneous in x and r. If all r_i<1 and any coordinate in (x,r) is nonzero, simultaneous scaling provides a two-sided feasible direction. Hence a vertex either has some r_i=1, or has all r_i=0 and x=0. In the latter case the entire repair is integral. This gives m<=k-1. The general threshold bound increases with m, since (m/(m+1))^(m+1) increases.

Archive lenses: the [Cayley multiplicative law](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) suggests changing coordinates to preserve a product, here the telescoping threshold ratios; the [reverse-Markov gap test](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) distinguishes an average certificate from a best threshold; the [fixed integral H3 detector under deletions](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) suggests carrying one solution across many deletion cards, here one scaled fractional shore vector.

This controls a prescribed two-shore repair given its fractional data. It does not show that actual interval extremizers supply inexpensive released shores or prove either [signed mean](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
