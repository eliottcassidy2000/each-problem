# S509b: a universal strict runner-clock movie with optimal exponential scale

Source [S509b closeout of the A000568 projection defect](https://github.com/eliottcassidy2000/math/commit/d2d3db95909b042c4350085adcf56fedcee5a658) and [actual pointed projection code](https://github.com/eliottcassidy2000/math/blob/bad4d306d323cbf736f5d79c653ed4a0bf009f03/04-computation/lrc_a000568_iso_analogy_s509.py). The preceding [S509 carousel movie](https://github.com/eliottcassidy2000/each-problem/commit/1f53f4f9a762600a16d93a79c202a00022372f91) realizes all masks in one named carousel. This separate closeout packet warrants a strictly stronger result: one primitive speed row realizes *every strict joint half-turn/threshold cell in every cyclic label order*, with the correct order of growth of its necessary maximum speed. It does not require the actual target row to have that universality.

## Finite grid for any joint phase cell

Let n≥3. Include stationary label 0 and write its phase as x_0=0, remaining phases 0<x_i<1. A strict joint cell specifies for each unordered pair the clockwise half-turn orientation and whether its clockwise or counterclockwise separation is strictly less than 1/n; assume no coincidence, half-turn tie or threshold equality. Include the cyclic order of the labels in the cell description. For any physically feasible such cell, there is a rational realization on the common grid
```
Q=2n(n+1).
```
To prove this, in the specified linear order with label 0 first, for each pair the positive difference of their positions lies strictly between two consecutive breakpoints in {0,1/n,1/2,1−1/n,1}; include the strict order inequalities and the bounds 0<x_i−x_0<1. Every condition is a strict difference inequality. Scale all coordinates by 2n, making the right-hand bounds integers. A feasible system of strict difference inequalities has strictly positive integer total upper-bound weight on every directed constraint cycle. Multiplying the bounds by n+1 and subtracting 1 from each gives ordinary integer constraints with no negative cycle: every simple constraint cycle has length at most n and original total at least 1. Integer shortest paths yield a solution. Divide by Q and translate x_0 to zero. Every original inequality then has slack at least 1/Q.

This is the same integer-margin mechanism as the [density/Linial grid](https://github.com/eliottcassidy2000/each-problem/commit/53096927670c721bbecf75860a3970f4356aaff5), but now includes both physical clocks simultaneously and imposes no density-gauge convention. It does not extend automatically to all boundary strata with specified exact equalities.

## One primitive row

Choose B=8nQ+1, so B≡1 mod n. Fix the positive distinct integer speeds
```
v_i=iB^(i−1), i=1,...,n−1, together with v_0=0.
```
Since v_1=1 the gcd is one. For any grid phase realization above, let d_i=floor(Bx_i/i) and t=Σ d_i/B^i. Exactly as in S509, the actual phase v_it mod1 lies within i/B of x_i. The position bounds have slack at least 1/Q, so there is no unintended wrap; each pair error is at most 2n/B<1/Q. Hence all strict phase/threshold and cyclic order inequalities survive simultaneously.

Thus this *one row* visits every feasible strict joint cell, not merely one mask per carousel. Its speed cap is at most (n−1)(16n²(n+1)+1)^(n−2)=exp(O(n log n)), and it also attains exact equal spacing at t=1/n. The number of target cells may be enormous but this digit compiler selects the time without building a separate CRT modulus for every cell.

## Matching order of velocity growth

For odd n≥3 the named regular carousel with stationary observer 0 can be relabeled in (n−1)! distinct ways: its automorphisms are only rotations, so fixing label 0 leaves no nonidentity automorphism, by [S507](https://github.com/eliottcassidy2000/each-problem/commit/03c0921282161aa6d54e758bb360f02fc39e6e87). Every one of these boards has at least M_n−1 strict mask realizations from S506 (omit the all-lonely equal-spacing state). Each nonempty mask realization uses strict adjacent threshold inequalities and odd-order strict half-turn comparisons. Nonadjacent distances are safely above 1/n for n≥5 by closeness to the equal n-gon; for n=3 the three pairs are adjacent in the cycle. The construction gives distinct strict joint registers for distinct masks and named carousel boards. Therefore there are at least (n−1)!(M_n−1) distinct joint targets.

Any integer speed row with max speed V has at most 2|v_i−v_j| half-turn events (including collision) and 2|v_i−v_j| threshold events for each pair. The union has at most 2n(n−1)V events, and each strict open time cell produces just one joint register. Thus (allowing one extra boundary cell)
```
V ≥ ((n−1)!(M_n−1)−1)/(2n(n−1)).
```
Since M_n grows as λ^n with λ>1, log V=Ω(n log n) along odd n. Combined with the explicit row, the optimal maximum-speed scale for universality of the full named strict register satisfies
```
log V_universal(n)=Θ(n log n)
```
along odd n. In contrast, universality only for the fixed named carousel's masks has the weaker exponential lower bound. This identifies where the extra log n cost comes from: retaining every **named cyclic order**, rather than a single mask chamber.

## Exact replay

At n=3,4 enumerate all grid position tuples with stationary coordinate zero and no forbidden pair equality; these are all feasible strict cells by the grid theorem. Exact BigInt comparison of the digit-compiled row reproduced every strict register: 324 coordinate tuples and 36 distinct joint registers at n=3, 32,256 coordinate tuples and 384 registers at n=4. A separate deterministic sample of 11,865 strict tuples at n=5 also reproduced their registers. For reproducibility, calculate t as integer A=Σd_i B^(n−1−i) over denominator B^(n−1), and actual residues v_i A mod B^(n−1). Compare the integer separation signs against 1/n and 1/2 by multiplication. Exact named positive-difference order is preserved since the bound also covers the zero walls.

## Connections

- [S509 marked projection defect](https://github.com/eliottcassidy2000/each-problem/commit/1f53f4f9a762600a16d93a79c202a00022372f91) is the restricted fixed-carousel version; the factorial label multiplier supplies a matching lower order for full universality.
- [S506c affine Linial chamber reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/53096927670c721bbecf75860a3970f4356aaff5) gives the integer-margin certificate now extended to a finer combined switchboard.
- [S500 homometric difference deck](https://github.com/eliottcassidy2000/each-problem/commit/7b06b021f2ed36892084f8416f1530ea3a4ce80c) highlights the extra physical label information that costs the factorial growth. The lower bound counts labeled states, not unmarked H values.
- [S507 exact group quotient](https://github.com/eliottcassidy2000/each-problem/commit/03c0921282161aa6d54e758bb360f02fc39e6e87) provides the precise stabilizer argument underlying the lower bound.

This does not prove LRC. The specially constructed universal row already has a known safe time, and the result actually rules out inferring trajectories of all other rows from a static marked quotient. Fixed row dynamical restrictions or exact boundary events remain the relevant unproved global mechanisms.
