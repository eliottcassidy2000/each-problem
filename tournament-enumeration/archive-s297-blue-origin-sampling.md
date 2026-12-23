# S297: exact odds of recovering a blue origin by resampling the cut

[Source: cyclic-frame counts by stabilizer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md).

Choose the non-cycle chord bits of a fixed labelled directed n-cycle independently and fairly. Let D=n(n−3)/2, F=floor((n−3)/2), b=1 if n is odd and 2 otherwise. Let U_r,B_r denote the archive's labelled counts of all masks and of masks blue at origin 0, respectively, with exact odd rotation stabilizer order r. Let X be the number of blue origins among the n labelled origins of one sampled mask. Its exact positive mass is
```
Pr(X=b r and stabilizer size r) = n B_r/(b r 2^D).
```
To see this, count (mask, blue origin) by origin, giving n B_r. For any mask contributing, the archived reflection calculation gives exactly b r blue origins, proving the division. The remaining probability has X=0. In particular E X = n·2^(−(D−F)/2), but the chance of *any* blue origin is generally not E X divided by b because a surviving rotation can identify multiple labelled origins.

With t independent uniform cuts of the same sampled mask, the exact success probability is
```
Σ_(r|n, r odd) [ n B_r/(b r 2^D) · (1−(1−b r/n)^t) ].
```
For sampling t≤n distinct origins without replacement, replace the last factor by 1−binom(n−br,t)/binom(n,t). When n is a power of two only r=1 exists; in that case the chance of any repair is exactly n/b times the chance a preselected cut is blue. The formula describes fair labelled cycles and does not import uniform unmarked class weighting. It is an example of a latent symmetry parameter producing correlations between named reports even when all individual origin marginals agree.
