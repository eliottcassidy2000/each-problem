# Optimal named triangle bank and logarithmic calibrated sample size

In the [calibrated triangle mean model](https://github.com/eliottcassidy2000/each-problem/commit/b80ed745d00122f387f5285930768827aadf4273), each triple query recovers its three arc signs up to a common reversal. The exact minimum number of named triple queries to recover a labeled n-vertex tournament up to converse is
```
ceil((binom(n,2)−1)/2)  (n≥2).
```
The same count recovers the labeled tournament given one known orientation.

Indeed each triple connects its three arc labels in the constraint graph. It merges at most three components and cannot reduce their number by more than two. Conversely, signs in any connected component are read up to one common sign; if the graph is disconnected one may flip any whole component without changing any measured triangle mean. This also proves the lower bound for adaptive queries along any realized transcript, since that alternative input has the same results at each queried triple.

## All-order optimal construction

Begin with known relative values on a K_n, n≥2. To add four vertices take two old names 1,2 and name the four new ones 3,4,5,6. Use, in order,
```
123, 124, 125, 136, 246, 356, 345.
```
Starting at edge 12, each triangle contains exactly one previously known arc and adds two new arcs. This covers the whole K6. For each other old vertex v, add triangles v34 and v56, resolving all four missing v-to-new arcs. The extension uses 7+2(n−2)=2n+3 queries, exactly half the increase 4n+6 in arc count, so preserves optimality. Start at n=2,3,4,5 with respectively 0,1,3,5 queries, obtained by pairing older neighbors as each new vertex is added. These four bases cover every n modulo four.

## Constant palette in repeated experiments

If the calibration can change across samples, give each edge an independent color on each board, uniformly from biases 1/4,1/2,3/4, known to the observer, and use that board's calibrated independent flips. For each queried triangle use just the event that its edges have the three prescribed colors in one fixed order. This has probability 1/27. The empirical mean of cyclicity times that indicator estimates the mean for the fixed calibration divided by 27. Its four possible values have a separation at least 1/864, so Hoeffding plus a union bound gives O(log(n/delta)) noisy boards for success 1−delta on the whole optimal triangle bank.

This logarithmic n scale is necessary at constant success under nonadaptive calibrations with crossover probabilities uniformly in [epsilon,1−epsilon], even if the entire noisy edge vector is visible. Under the uniform independent prior on the unknown edge signs and for a fixed calibration, the posterior factors across edges. For one edge and S samples, the all-positive observation sequence alone gives Bayes error at least epsilon^S/2 (both reference signs produce it with probability at least epsilon^S). Independent per-edge observations therefore give exact-recovery probability at most (1−epsilon^S/2)^binom(n,2), and allowing converse doubles this upper bound at most. The bound holds also for randomized calibrations drawn before the samples by conditioning on their realizations. Neither optimality assertion concerns unmarked observations or Hamilton counts.
