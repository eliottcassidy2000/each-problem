# Simultaneous mesoscopic increments and tail saturation on most starts

This strengthens the [mesoscopic scale-density sandwich](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md).
The [shared-tail construction](https://github.com/eliottcassidy2000/each-problem/commit/c8eb2a785030979129f90fd99eec9df3feb56030)
gives a named repair at macroscopic ratios. Here the exact *maxima*
have near-linear increments simultaneously at shorter lengths, for
most starting points in most dyadic shells. This does not construct
a repair of an arbitrary fixed old maximum.

Let r=r_3, X=2^j, d=r(X)/X, h≥4 be an integer with h<j, and
w=2^(j−floor(h/2)). Write d_i=r(2^i)/2^i and F_i=−log d_i.
Assume F_(j+h)−F_(j−h)≤η, where 0≤η≤1, and set
`δ=η+2^(−floor(h/2))`.
For all 0<μ≤1/2, apart from O(δX/μ) starts N∈[X,2X), **simultaneously
for every integer H∈[w/μ,X]**,
```
r(N+H)−r(N) = d H (1+O(δ+μ)).
```
In particular, taking μ=√δ on good shells gives a quantitative
mesoscopic plateau exclusion. The interval of lengths is understood
to be empty if its lower endpoint exceeds X.

## Proof

First sandwich interval densities uniformly for w≤Y≤4X.
Subdivide Y into pieces of length 2^(j−h) for the upper bound,
and subdivide 2^(j+h) into pieces of length at most Y for the
lower bound. Since d_(j−h)/d_(j+h)≤exp η,
```
r(Y)/Y = d (1+O(δ)).
```
Let U=r(w)/w. For each residue a=0,…,w−1, work on the chain
n_i=X+a+iw, for i=0,…,2X/w. Its individual deficits
```
b_i = U w − (r(n_(i+1))−r(n_i))
```
are nonnegative by subadditivity. By telescoping and the preceding
density bounds, the total on this whole chain is O(δ d X).
The endpoint estimates are uniform in the residue a.

Declare a chain start bad if a forward block of K≥1 of its deficits,
within the chain, has sum more than μ d w K. Greedily choose the
leftmost uncovered bad start and one witness block; all subsequently
chosen blocks are disjoint, and together they cover the bad starts.
The total length of chosen blocks is at most
Σ b_i/(μ d w). Thus at most O(δ X/(μ w)) bad starts occur on each
residue chain. Summing over residues gives the stated O(δX/μ) bound,
with no union bound over the possible lengths.

For a good start N and H≤X, put K=floor(H/w), so the K-block
window stays inside the chain. Monotonicity gives
`r(N+H)−r(N) ≥ (U−μd)Kw`.
For H≥w/μ, the loss H−Kw≤w costs relative O(μ).
In the other direction, subadditivity and splitting H at multiples
of w give `r(N+H)−r(N)≤r(H)≤U(H+w)`. The two bounds prove the law.

## A consequence on actual extremizers

For every good N, every one of those lengths H, and **every**
maximum AP-free B⊂[0,N+H), its last H sites give a near-maximal
H-interval configuration. Moreover its first N sites are within
O((δ+μ)dH) of r(N), with the error measured on the H scale,
not the N scale. In detail,
```
r(N+H)−r(N) ≤ |B∩[N,N+H)| ≤ r(H),
0 ≤ r(N)−|B∩[0,N)| ≤ r(N)+r(H)−r(N+H).
```
The outer bounds differ by O((δ+μ)dH). Reflection gives the same
conclusion for the other end. For a near-maximal larger B, add its
absolute deficit to the displayed errors.

For one explicit hierarchy, use h=floor(J^1/4) and η=J^(−1/8)
on j∈[J,2J), J sufficiently large. The original dyadic telescoping
argument and the classical sphere lower bound leave only
O(J^(7/8)) bad shells. In each remaining shell choose μ=√δ.
Apart from O(J^(−1/16) X) starting points, the estimate holds for
all H from O(J^(1/16) X 2^(−floor(h/2))) through X, with relative
error O(J^(−1/16)). This is a statement in dyadic-shell density
and within-shell density, not natural density one over all N.

## What this does not settle

The maximal proof uses only monotonicity, subadditivity and the
scale-density sandwich. It is compatible with the archive's
oscillating scalar profile, and thus gives neither the signed
square/cube means nor the fixed-length asymptotic. It also neither
builds an exchange preserving an arbitrary old extremizer nor
bounds plateaus much shorter than this mesoscopic window. Its
new use of actual extremizers is a two-part saturation conclusion
at the scale of the *small* piece.

## Three archive lenses

- [Gilbreath signed terminal tail deficit](https://github.com/eliottcassidy2000/math/blob/540f1f65cd600d46cf69c8b63f966fbbce4e2db8/research/gilbreath_terminal_gap_exact_signed_tail_deficit_20261214.md)
  motivates paying all endpoints from an explicit one-sided deficit
  ledger rather than averaging away individual failing windows.
- [Ferrers bounded overshoot integral](https://github.com/eliottcassidy2000/math/blob/8a18d4c38640252d6ab602b81634afcaa2bb9e34/research/gilbreath-ferrers-jump-layer-exact-balance-shift.md)
  retains the finite end before extending an estimate; here every
  witnessing forward block is clipped to the chain endpoint.
- [Totient-tail integer-height crossover](https://github.com/eliottcassidy2000/math/blob/95240310661b0cc61d57a2dc340a8e4ec8a36cf5/research/erdos50-fixed-tail-integer-height-crossover.md)
  separates transition-window information from a fixed-height average;
  here a single stopping-block argument is what turns endpoint
  density into one estimate for every mesoscopic length.
