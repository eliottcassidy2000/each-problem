# The common-phase density defect is uniform over the large ambient scale

Set R=r_3. Let A(n)>0 be any function tending to infinity. Define the best large-ambient density defect
```
b_*(n) = inf over integers N ≥ A(n)nR(n) of [R(n)−nR(N)/N].
```
For every fixed 0≤c≤1 the upper limiting fraction of n in [X,2X) with b_*(n)≤c is at most c. The lower limiting average of b_* over [X,2X) is at least 1/2. Thus the previous [square common-phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/6dba5286d04b3886bc78cf978abe69448fc7c018) holds *simultaneously* for all ambient integers above the stated threshold, not only for square ambient sizes. For example, A(n)=sqrt(n/R(n)) tends to infinity by Roth and puts the threshold below n² for all sufficiently large n, hence includes all real powers n^p with p≥2 (rounded to integers).

**Two tilings with independently selected ambient sizes.** Write m=n+j, u=R(m)−R(n)≥0, q=N/n. To upper-bound R(N), use floor(q(1−j/n)) intervals of length m plus a tail. The tail is at most q j²/n+m, because (1−j/n)(n+j)=n−j²/n. Subadditivity and R(t)≤t give
```
(1−j/n)u ≥ jR(n)/n−b(n,N)−j²/n−[1+R(m)]/q .
```
For a completely independent M at the input m, let Q=M/m and tile M with floor(Q(1+j/m)) intervals of length n. The tail bound is Q j²/m+n. Then
```
u ≤ jR(n)/m+b(m,M)+j²/m+[1+R(n)]/Q .
```
The first inequality and u≥0 let us drop the factor 1−j/n on its left, so neither comparison loses a multiplier on b.

On the same adaptive blocks as in the square proof, j=O(X/R(X)), hence j²/n=o(1) and R(m)/R(n)=1+o(1) uniformly. The remainders above are uniformly o(1) for all N and M in their respective ranges, since q≥A(n)R(n) and Q≥A(m)R(m). Take the infima independently in the respective inequalities. They give exactly the block comparison for b_* needed by the common-phase proof and hence its uniform small-value bound. Finally b_*(n)≥−1/A(n) by packing into width-n intervals and one residual. This negligible possible negative part allows the same layer-cake proof of the mean lower bound.

The improvement is an all-ambient lower bound for an unnormalized density difference. A difference of order one here is still at relative scale 1/R(n); it does not determine either signed power mean or the fixed-length equivalent.
