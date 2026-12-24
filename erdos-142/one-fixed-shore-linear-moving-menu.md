# Erdős 142: one fixed shore serves all shifts if its partner may change

Write r=r₃. On a density-one subsequence of dyadic lengths m, an extremizer U for [0,2m) supplies one fixed A⊂[0,m) and a menu of B_h⊂[0,m) for every integer 0≤h≤m. Uniformly in h, both shore sizes are (1−o(1))r(m), their shifted union A∪(B_h+h) is AP-free, and
  |A∩(B_h+h)|/r(m)=1−h/m+o(1).
For any fixed θ<1/4 the normalized subsets B_h are pairwise distinct for 0≤h≤θm, so the menu has at least floor(θm)+1 genuine distinct members. This last count is of specified subsets in a common normalized window, not of shapes modulo translation.

## Quantitative block witness

For m=2^j and b=m/2^L with L≤j, let D=2^(L+1)r(b)−r(2m)≥0. Partition the maximizing U into the standard b-blocks. Each block has at most r(b) sites and the sum of deficits is D. For every contiguous interval P⊂[0,2m) of length n, including intervals not on the grid,
  (n/b−2)r(b)−D ≤ |U∩P| ≤ (n/b+2)r(b).
This follows by counting whole and intersected blocks, respectively. Also 2^L r(b)−D≤r(m)≤2^L r(b), by using the prefix for the first inequality and partitioning an m-maximizer for the second. Consequently
  | |U∩P| − (n/m)r(m) | ≤ 2r(b)+3D
for all P. Take A=U∩[0,m) and B_h=(U∩[h,h+m))−h. Applying the inequality to their windows and the common interval [h,m) gives the claims whenever L grows with D=o(r(m)).

Here is why such scales are abundant. The normalized losses t_j=log(2^j/r(2^j)) have nonnegative differences and t_j=o(j), by the elementary digit-sphere lower bound recalled in the [four-block note](https://github.com/eliottcassidy2000/each-problem/commit/f2e5fa197c2e95c667599149f06e0c84f720465c). For each fixed L the telescoping difference t_(j+1)−t_(j−L) tends to zero in density (its mean tends to zero). Choose L increasing sufficiently slowly on a density-one subsequence, so the same difference tends to zero there. Since D/r(m)=2·exp(t_j−t_(j−L))·[1−exp(−(t_(j+1)−t_(j−L)))], this gives the required block error. For an explicit diagonal, on index bands [2^k,2^(k+1)) choose the largest L≤k that passes a prefix mean threshold for that band, growing arbitrarily slowly as warranted. The means for each fixed L tend to zero on these bands, and a vanishing Markov threshold gives a density-one good set.

For distinct h,h′≤θm, if B_h=B_h′=B, the two hitting subsets of B have sizes at least (1−θ−o(1))r(m) each. Their intersection has size at least (1−2θ−o(1))r(m)>|A|/2. This would give more than |A|/2 fixed-distance pairs in A, impossible since such pairs form a matching in a 3-AP-free set. Thus these normalized partners are distinct. A fixed-shape shift-roster theorem cannot be union-bounded over a bounded list of candidate shapes, even with one shore fixed and only an o(r(m)) tolerance.

This uses [mesoscopic partition stability](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2), [Weil’s second-moment sharpening](https://github.com/eliottcassidy2000/each-problem/commit/23f9662a531ae9749550b23e1568fc8cea272bc5), and the [four-block obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f2e5fa197c2e95c667599149f06e0c84f720465c). Exact optimality of both shores and the [signed power means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) remain open in this argument.
