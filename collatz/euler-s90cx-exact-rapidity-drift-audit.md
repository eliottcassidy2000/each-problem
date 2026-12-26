# S90cx: retain the affine correction in Collatz rapidity

In [S90cx](https://github.com/eliottcassidy2000/math/commit/44e84621340c25707cec4835d29ba7498fc3c465) the approximation drops the affine +1. For accelerated odd states x_i with e_i=v₂(3x_i+1), this yields the exact identity
2(w_N−w_0)=N ln(3)−ln(2) Σ e_i+Σ ln(1+1/(3x_i)),
where w_i=ln(x_i)/2. The last sum is strictly positive, not a nonlinear change-of-variable error.

For any finite block starting at x and maintaining odds x_i≥B, an excess of ≥N log₂(1+1/(3B)) halvings over N log₂3 guarantees nonincrease of the endpoint, strictly unless the log estimates are saturated. Conversely a total halving count ≤N log₂3 excludes any endpoint decrease. Between these thresholds the full carry term matters. If the x_i in the block are distinct, sum 1/(3x_i) is at most (1/6) ln(1+2N/B)+1/(3B), by ordering them increasingly with separation at least two. This controls the needed extra carry budget logarithmically rather than proportionally to duration.

A negative average on a finite test bank does not imply that every integer has negative long-run drift. For Gilbreath, retaining the positive carry instead of dropping it is analogous to retaining actual comparison data alongside the Rule 90 shadow; the statement here is only about Collatz and does not certify a prime-gap boundary.
