# Transfer 628: Hamilton information loss and the exact local path-check nerve

Full source [S71q](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5) read, including script, output, six hypotheses and both broadcasts. Its small-order information fractions are finite, and the proposed Hamilton-path restriction presheaf needs a correction.

## 1. Information fraction tends to zero

For uniform labeled n-tournament T let H=H(T) and m=n(n-1)/2. Since H is an integer in [1,n!], its Shannon entropy S(H)<=log2(n!)=O(n log n); hence S(H)/m=O(log n/n)->0, not the archived constant .27.

The [uniform Walsh variance and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give a stronger two-sided logarithmic estimate:
```
(1/4) log2 n - O(1) <= S(H) <= log2(n!/2^(n-1)) - (1/2)log2 n + O(1).
```
For the upper bound add independent continuous uniform noise in [-1/2,1/2] to the integer H. The resulting differential entropy equals S(H) in bits and variance is Var(H)+1/12. Gaussian maximum entropy (by nonnegative divergence to its matching Gaussian) bounds it by half log2(2pi e (Var(H)+1/12)). Use Var(H)/E(H)^2~2/n and E(H)=n!/2^(n-1).

For the lower bound write Y=sqrt(n/2)(H/EH-1), F its normalized degree-two part. The cited proof gives E|Y-F|^2=O(n^-1). Its Lindeberg replacement argument bounds the difference between smooth test expectations for F and the corresponding Gaussian quadratic F_G by C n^-1 sup|test'''|. The Gaussian polynomial differs in L^2 by O(n^-1/2) from a centered standardized chi-square with n-1 degrees, up to a bounded scale factor tending to one. Its density is uniformly bounded (the gamma density at its mode and Stirling). For any target a, choose delta=n^-1/4. The probability Y=a is at most O(n^-1 delta^-2) plus the probability F lies within delta of a. Bound this using a smooth cutoff equal to one there, supported within 2delta, with third derivative O(delta^-3). After Lindeberg the analogous Gaussian event is at most O(delta+n^-1 delta^-2). Total O(delta+n^-1 delta^-3+n^-1 delta^-2)=O(n^-1/4), uniformly in a. Consequently min-entropy, hence Shannon entropy, is at least (1/4)log2 n-O(1). This is neither a sharp entropy asymptotic nor exact local limit theorem. In particular conditional entropy of T given H is m-S(H)=m-O(n log n).

## 2. The actual local-to-global path nerve

The proposed presheaf assigning Hamilton paths to arbitrary induced subtournaments with subword restriction is not defined: on a directed triangle, restricting the path 0->1->2 to {0,2} gives the order 0,2, which need not be a directed path. Indeed the only full path whose every two-site subword is directed forward is the order of a transitive tournament. The finite Boolean quotient is discrete, not literally RP^(m-1).

A repair uses **position charts**, not deletion of vertices. Fix n ordered positions, a family of subsets C of [n] (union all positions), and a tournament T with n named vertices. A local section on a chart is an injective map from its positions into V(T), satisfying forward arcs for every pair of consecutive ambient positions lying in the chart. Restriction now preserves both conditions. Compatible local sections glue to a unique map of all positions by ordinary set gluing; it need not be a Hamilton path without an adequate chart nerve.

**Exact universal criterion.** For every n-tournament, all compatible local sections glue to a directed Hamilton path iff both hold:
- each consecutive pair {i,i+1} lies in a chart;
- each pair {i,j} at distance at least 3 lies in a chart.

Proof of sufficiency: the first condition enforces all required forward arcs and prevents adjacent equal labels. At distance two, repeated label would force the two opposite arcs between that label and the intervening label, impossible in a tournament. The second condition enforces injectivity of every other pair. Global injection between equal finite sets is bijection.

For necessity, if a consecutive pair is not covered, assign distinct vertices to all positions and orient the missing required arc backward, all other consecutive arcs forward. Charts pass, global path fails. If some pair at distance at least three is not covered, identify those two positions with the same vertex, assign distinct labels to all others (one vertex unused), and orient every required consecutive arc forward. There is no loop or opposing constraint: there is just one repeated vertex, and its two occurrences are separated by at least three, so their neighboring positions are distinct. Complete unused pair orientations arbitrarily. Each chart sees distinct labels, so its local section is valid, but global map is not bijective. This construction works for every missing marked pair separately.

Consequently pair-sized charts need exactly binom(n,2)-(n-2) distinct checks for n>=2, not all binom(n,2). The omitted distance-two comparisons are precisely implied by antisymmetry and the forward-step checks. Conversely all larger-distance collisions remain individually possible with every other pair check present. For charts of size at most b, the required pairs are the edge set of K_n minus the distance-two graph; covering these pairs is the precise combinatorial problem. This is a constraint-satisfaction local gluing theorem; it does not assert that Hamilton paths restrict on vertex-deletion charts or that the original presheaf is a sheaf for every cover.

## 3. Abstraction audit

Complement invariance and even Walsh support are equivalent linear conditions, not successive dimension cuts. Polynomial interpolation is multilinear over real/integer coefficients, not an additive F_2-to-Z map. Oddness is not implied by positivity and complement invariance of an arbitrary function. The source's score/H proxy is not an isomorphism classifier (n=5 gives 11 proxy cells versus 12 actual types). Its numerical decomposability test is an SCC/ordered-join test, not general modular primeness; [exact lexicographic run expansion](https://github.com/eliottcassidy2000/each-problem/commit/260c102560c5cebcf49fb604eb6cec9af3bba062) makes arbitrary substitution distinct from the transitive product-only rule. A correct recurrence uses endpoint-conditioned states; scalar H alone on smaller tournaments does not provide all those values. The formal series with coefficient 2^((n-1)(n-2)/2) has zero analytic radius of convergence, not exponential growth in n. Stone duality here applies to the finite Boolean algebra of properties; H maps its finite discrete spectrum to its finite discrete image, not to Spec(Z) as claimed. Evaluating an independence polynomial at 1 gives the number of independent sets, not 2^|Omega| unless the conflict graph is edgeless.

No broad categorical or Chan–Pak resolution follows from this corrected local chart theorem.
