# A uniform physical lower shell count for the all-expanding Collatz subtree

The [all-length expanding inverse scheduler](https://github.com/eliottcassidy2000/each-problem/commit/77d20c32b88c3f9d644a862fd5af105dd832e254) uses a supremum over three lifted rows to get upper counting bounds. The opposite row inequality gives a uniform *lower* count for this same physical tree, independent of the larger debt-36 macro bank.

Let u≥5 be an odd 3-unit and keep only fertile odd inverse edges y→(2^k y−1)/3 with 2≤k≤27; fertile means that the child is integral and not divisible by 3. Put s=19/40. For X>u the first crossings of X on this tree contain at least .124203485 (X/u)^s distinct odd integers in [X,(2^27/3)X). This is a count on ordinary integer branches, not Haar and not a convergence claim.

## Exact certificate

Let D=2187, M=3D, Q=10^12, P=10^9. For k=2,…,27 let W_k be the greatest nonnegative integer w with w^40·2^(19k)≤3^19 Q^40 (binary search). For each unit y in [0,D), each j=0,1,2 and each k, set x=2^k(y+jD) mod M. Include the term W_k V((x−1)/3) only when x≡1 mod3 and (x−1)/3 is a unit mod3. Write A_y(V) for the minimum of the three sums. Starting at V≡P, make 120 simultaneous rounds
```
V_new(y) = ceil(P A_y(V) / max_b A_b(V)).
```
Exact final checks: min V=124203485, max V=P, weighted checksum ∑(i+1)V_i mod 1000000007=763462483 in increasing-unit order; min_y (A_y−QV_y)=569260440713945162; min_y floor(10^9 A_y/(QV_y))=1004583285. The test uses only integer powers, minima, maxima and divisions.

## Why that gives a lower count

For an actual parent y and child x the weight (y/x)^s V(x mod D)/V(y mod D) is no smaller than the tested weight since x<2^k y/3. The minimum-row certificate makes the actual outgoing sum at least one, on every lift. Normalize at each vertex to a probability law. A path's probability is **at most** its unnormalized weight, which telescopes to (u/v)^s V(v mod D)/V(u mod D). This upper bound on individual cylinder mass is the reverse of the upper-count certificate.

Each edge increases height by at least 19/15, so the first crossings of X form a finite cut of total probability one. Each crossing has probability at most (X/u)^(-s) P/min V, and overshoots by a factor less than 2^27/3. Different paths from u have different physical endpoints: at equal depth the unique forward odd map identifies the path, and at unequal depth coincidence would force a return to u inside a strictly increasing inverse path. This proves the count. No exponent-one steps are used.