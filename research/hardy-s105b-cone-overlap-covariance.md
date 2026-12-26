# S105b — The cone ratio is an overlap law, not a distributional shape

Source: [S105b](https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af). The archived 1/3 relative variance at orders 3 and 4 is correct; the triangular distribution analogy is not exact (the continuous symmetric triangular law on [0,2μ] has variance μ²/6, not μ²/3).

## Exact marked covariance
For uniform independent orientations on a common vertex set, let X_U=H(T[U])/(|U|!/2^(|U|-1)), for nonempty U. Put i=|U|, j=|V|, m=|U∩V|. Then
`Cov(X_U,X_V) = Σ_{r≥1} Σ_{c=1}^r 2^c binom(r-1,c-1) (m)_{2r+c}/[c! (i)_{2r}(j)_{2r}]`,
where (x)_k is the falling factorial; sum only over 2r+c≤m.

Proof: expand the normalized Hamilton path count in independent ±1 edge characters. A selected edge graph must be a disjoint union of paths. Any odd-length selected component cancels under its reversal. A forest of c even-length paths totaling 2r edges has coefficient sign times 2^c/(i)_{2r}, by contracting each path and choosing its orientation independently. The sign depends only on the named directed edge variables, not on ambient order. Orthogonality retains common forests on U∩V. Count these by assigning ordered positive half-lengths summing to r, choosing 2r+c distinct vertices in order, then dividing by 2^c c! (individual component reversal and component order). Multiply by the two coefficients to obtain the formula.

In particular overlap ≤2 gives exact zero covariance (and in fact independence: conditioned on their one shared arc, each H law is constant by total reversal). Overlap 3 gives 12/[(i)_2(j)_2]. For m≥3 covariance is positive. The order-3 and order-4 relative variances are both 1/3 because only the r=1,c=1 term survives.

Exact finite replay: enumerate all 1024 five-site labeled tournaments and Held–Karp compute each pair of induced H counts. Rows (i,j,m, sum H_U H_V) are [[3,3,3,3072],[3,3,2,2304],[3,4,3,5376],[4,4,3,9984],[4,5,4,27648],[5,5,5,75840]]. This distinguishes the named overlap from an unmarked histogram, just as the recent joint literal SRCP audit distinguishes arc marginals from component co-membership. No distributional identification or Chan–Pak conclusion is asserted.
