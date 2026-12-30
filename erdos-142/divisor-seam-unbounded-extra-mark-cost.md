# Many divisors force an unbounded number of extra seam marks

Use the [divisor-step barrier duality](https://github.com/eliottcassidy2000/each-problem/commit/8d76a46fc86e23ea5a13f3892cc98e0ca28d02f9). Let q be composite, s≤min(n,2q), and k the number of distinct primes r≥11 dividing q. For an actual AP-free set A on [0,qn+s), if |A|>q r₃(n), then the marked chart contains an ordinary staircase and **at least max(0,ceil(2√k−2)) extra sites** beyond its q+1 vertices. With uniquely occupied endpoint rows of that staircase the stronger lower bound is k.

Fix a contiguous barrier and call everything else in the marked chart extra. Write e_L,e_R for extra counts in rows 0,q and e_I for the extra count in the interior. For every prime r in the count let p_r=q/r>1. For distinct r,t, lcm(p_r,p_t)=q. No interior chart row is divisible by both. Hence at most e_I of the p_r see an extra interior site in their sampled rows; all others have fixed interior samples from the original barrier. A positive gain forces a step-p_r barrier in some residue lane for each r.

For those p_r with no interior repair visible, the step-p_r barrier chooses one site in each endpoint row, and its sequence of r column increments is nonnegative and divisible by p_r. All increments except possibly the first and last are *strictly* positive: consecutive interior samples at equal columns imply at least three consecutive original rows in that column, since p_r>1. Suppose two such p_r use the same pair of endpoint sites. The common endpoint rise is nonnegative, divisible by q, and less than 2q. It cannot be 0, as that would make the entire sampled barrier an AP. If it is q, divide the r increments by p_r. They sum to r, with at most two zero entries (only at the flanks). The total excess over one among the positive entries equals the number of zeros, at most two. In particular at most two entries exceed one. Among the r−2 interior increments at least r−4 are ones, separated by at most two entries larger than one; since r≥11, some two ones are adjacent. The corresponding three sampled barrier sites form a literal AP. Thus no endpoint pair can be reused by two of these uncontaminated coarsenings.

Counting the endpoint pairs gives
```
k ≤ e_I + (1+e_L)(1+e_R)
  = 1 + e_I+e_L+e_R + e_L e_R
  ≤ (1+(e_I+e_L+e_R)/2)^2.
```
This proves the claimed occupancy price. When each endpoint row is unique, the same increment argument excludes rise q even for a single uncontaminated coarsening, but its endpoint rise need not be divisible by q unless the step-q test is also used. Use that test: with singleton endpoints it forces rise q (rise 0 would make the original barrier constant). Thus every p_r must see an extra interior site, forcing e_I≥k.

The bound grows on products of distinct primes and concerns actual interval sets with gain. It does not rule out the extra occupancy in an extremizer, and does not imply a signed mean or a fixed-length asymptotic.
