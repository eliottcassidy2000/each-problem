# Two-sided square packing forces an order-n mean deficit

Let R(n)=r_3(n), the maximum size of a 3-AP-free subset of an ordinary interval of length n, and set B(n)=nR(n)−R(n²), which is nonnegative. Then for every fixed 0<c<1/2,
```
limsup_(X→∞) (1/X) #{X≤n<2X : B(n)≤cn} ≤ c/(1−c).
```
In particular
```
liminf_(X→∞) (1/X) Σ_(X≤n<2X) B(n)/n ≥ 1−ln 2.
```
This bounds the actual integer packing deficit, not either of the dossier's signed power means.

**Two-ended comparison.** If n and m=n+j both satisfy the small-deficit condition, write u=R(m)−R(n), a nonnegative integer. Tile n² by n−j intervals of width n+j and its j² residual, and tile (n+j)² by n+2j intervals of width n and a j² residual. For 1≤j<n this gives
```
(n−j)u ≥ jR(n)−cn−R(j²);
u ≤ jR(n)/(n+j)+c+R(j²)/(n+j).
```
When the right side of the second inequality is <1, the integer increment must be zero. Then the first inequality gives jR(n)/n≤c+R(j²)/n.

**Adaptive blocks.** Fix 0<ε<1−c. Partition [X,2X) greedily into consecutive blocks starting at v of length floor((1−c−ε)v/R(v)), truncating the final one. This is well-defined for X large by Roth's o(n) estimate. Every length is O(X/R(X)). The elementary set of ternary integers with digits 0 or 1 is 3-AP-free (no carry in a+c=2b), giving R(X) ≫ X^(log_3 2). Thus uniformly throughout a block, R(j²)/n≤j²/X=O(X/R(X)²)=o(1), and the density R(n)/n is (1+o(1))R(v)/v: monotonicity and subadditivity give 0≤R(n)−R(v)≤n−v≪X/R(X). Apply the two-ended comparison from the first small-deficit index in each block to all later small-deficit indices. The integer increment is always zero, since the upper bound is at most (1−c−ε)(1+o(1))+c+o(1)<1. They therefore all lie within (c+o(1))v/R(v) of that first index. Divide by the length of the block, sum, and discard the one truncated block of o(X) sites. The upper density bound is c/(1−c−ε); send ε to zero.

The mean bound follows by integrating the lower tail complement over 0<c<1/2 and using Fatou's lemma. The integral is ∫(1−c/(1−c))dc = 1−ln 2 on that interval. Compare the [one-sided density-one plateau argument](https://github.com/eliottcassidy2000/each-problem/commit/eca76fe1953c689f09ff61c4ffd1c40e8e801bdc): here an actual plateau is *forced between two near-saturating inputs*, not preselected. The normalized saving in R(n²)/(nR(n)) at deficit cn is only c/R(n), so this does not in itself control the signed asymptotic errors.
