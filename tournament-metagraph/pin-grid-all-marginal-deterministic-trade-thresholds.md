# Every deterministic marginal threshold of the six-site pin-grid repair

Extend the [fifth-order collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/a0d8f00e46b3ea6342857134c3ccba7f688bf6da) and [S3 repair formula](https://github.com/eliottcassidy2000/each-problem/commit/691713b9363e3f0abc4d1ab145aac5f90ba0dd84). There are c regular orbits. Each orbit has six coherently named sites and repair f(w)=min(w,6−w), w the number of ones. The order-t observer keeps the aggregate histogram on every named subset of at most t coordinates; it does not retain which orbit made a contribution. Smaller orbit types are kept separately and unchanged.

For every t=0,…,5 the least c permitting any ambiguity in the total repair is exactly 2^t. The lattice of possible signed repair gaps over arbitrary c, and the first physical grid size, are:
```
 t                 0  1   2   3   4   5
 c_min             1  2   4   8  16  32
 first grid n      6  8  10  13  17  23
 gap generator     1  2   2   2   6  12
```

## Sharp integer trade mass

For a nonzero signed integer histogram D with zero t-marginals, total variation in the counting norm is at least 2^(t+1). For t=0 the positive and negative sums are equal positive integers. Otherwise some coordinate has both slices nonzero, since a support with at most one value per coordinate is a singleton. Fixing that coordinate to either value gives a nonzero trade with all (t−1)-marginals zero, so induction applies to both slices. Each histogram has mass at least half the total variation.

For attainment take the alternating signs on a face of dimension t+1 of the six-cube, freezing the remaining coordinates, and split into its positive and negative histograms. The margin cancellation follows by summing any omitted free bit. Its repair gap is ±Δ^(t+1)f(a), where a is the number of frozen ones. For t=0,…,5 take a=0,2,1,0,0,0 respectively: the absolute gaps are 1,2,2,2,6,12. Thus the trade mass is sharp even for detecting *repair*, not merely the entire histogram. Pad with identical unused orbits. The first grid sizes follow by substituting c(N) from the pinned fifth-order theorem, N=n−3.

## Gap lattice, not just the first example

A basis of the full integer histogram lattice is formed by assigning δ₁−δ₀ in all coordinates of a subset S and δ₀ elsewhere, and tensoring these six choices (unimodular change from the delta basis). The corresponding coefficient of D is exactly its moment Σ_x D(x)∏_{i∈S}x_i: on a basis vector indexed by R this moment is 1 precisely when S=R, and 0 otherwise. Therefore the trade lattice has the basis vectors with |S|>t, not merely a rational span. Each such basis trade contributes Δ^|S|f(0). The differences for orders 1,…,6 are 1,0,0,−2,6,−12, so the gcd of the allowed orders gives the claimed gap generator. All multiples of the gcd occur for sufficiently large histograms by taking positive and negative parts of an integer linear combination of the basis trades. This is an all-sizes lattice statement, not a claim that every allowed gap occurs at the minimal c.

A simple fixed-mark repair is also sharp in its own model. If the t-marginals are kept globally and the entire patterns of a fixed bank of r named regular orbits are read additionally, one can subtract them from the aggregate. The combined observer determines the repair iff c−r<2^t. Below that budget a parity face trade fits entirely in the unmarked orbits. This does not decide which *individual interval marks* or compressed curvature reads suffice.

The support argument also works for a d-bit orbit with even d=2m and the minority cost f(w)=min(w,d−w); every t<d still has threshold 2^t. For t≥1 choose frozen weight so the unique nonzero second difference Δ²f(m−1)=−2 appears in Δ^(t+1)f(a), which has only that one contributing term. The full-proper-marginal repair gap has generator 2 binom(d−2,m−1). This uses abstract orbit patterns; a geometry with smaller orbit size must afford the indicated number of coherently named regular orbits.
