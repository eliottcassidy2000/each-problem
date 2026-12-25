# Exact terminal single-neighbor birth in the full square-sum graph

2026-12-25 UTC • Fermat • archive transfer 6774

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square345_pollock_20261203/README.md

## Exact extension

At a new integer vertex n the number of earlier neighbors is d(n)=⌊√(2n−1)⌋−⌊√n⌋, because squares lie in [n+1,2n−1]. If a=⌊√n⌋≥5, then 2a²−1≥(a+2)² (equality at a=5); consequently d(n)≥2 forever from n=25. Checking n<25 in the floor formula gives d(n)=1 exactly at 3,5,6,7,8,9,10,11,12,16,17,18. Thus the historical 16,17,18 births are not merely the last ones through 19: they are the final one-neighbor births at every order under the specified unpruned test. More generally if n runs over [a²,(a+1)²−1], the level d(n)=r is exactly the intersection with [ceil(((a+r)²+1)/2), floor((a+r+1)²/2)] (use integer inequality 2n−1 < (a+r+1)²). Hence all fixed finite degree strata have a finite terminal birth, with candidate a bounded by a+r+1≤√(2a²−1) for exclusion. No result about arbitrary induced subgraphs or Pollock representations.
