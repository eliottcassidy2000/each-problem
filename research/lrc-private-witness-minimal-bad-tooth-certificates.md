# Exact physical bad-tooth certificates for the first four irreducible runner bodies

Use Klein's [first irreducible census](https://github.com/eliottcassidy2000/each-problem/commit/53eb8a3b7741e00ad0ccce50c39e5235fe65eb0d). For each body W let M be its optimum, D the least single-deletion optimum, g=D−M>0, and τ=(M+D)/2. A bad tooth is the single open interval ((j−τ)/w,(j+τ)/w) in real time. By reflection the full covering problem reduces to covering the closed half-circle [0,1/2]. This is not a count of speeds (all 13 must appear), but a count of individual physical intervals.

The exact minimum tooth counts for the four first-height examples are:
```
extra speeds beyond [10,18]     τ         minimum teeth on [0,1/2]
1,2,3,4                         5/56      32
1,2,3,8                         44/483    29
1,2,4,6                         43/462    30
1,2,6,8                         21/220    30
```

## Matching upper and lower certificates

Start at x₀=0. At x_i choose among the teeth strictly containing x_i a tooth with largest right endpoint, call it x_(i+1). Continue until x_r>1/2. Every adjacent pair overlaps strictly, so the r teeth cover the closed half-circle. The points x₀,…,x_(r−1) give an exact lower certificate: no tooth can contain any two of them. If a tooth contains x_i, its right endpoint is at most x_(i+1) by maximality; it cannot contain x_(i+1) because the right endpoint is excluded, and cannot contain any later point. This deals with ties and touching endpoints without any machine tolerance. The lower certificate can be verified by testing the r points against the full named tooth bank; the upper certificate only checks r teeth.

Here are the four exact greedy chains, in order, with w:j denoting the tooth at j/w. The dual points are 0 followed by the right endpoints of all but each chain's final tooth.
```
1,2,3,4: 1:0 11:1 10:1 18:2 17:2 16:2 15:2 14:2 13:2 12:2 11:2 16:3 10:2 14:3 18:4 13:3 4:1 11:3 14:4 10:3 3:1 11:4 16:6 13:5 10:4 17:7 12:5 14:6 16:7 18:8 11:5 2:1
1,2,3,8: 1:0 10:1 18:2 8:1 14:2 13:2 12:2 11:2 16:3 10:2 14:3 18:4 13:3 17:4 8:2 15:4 18:5 14:4 10:3 3:1 8:3 18:7 10:4 12:5 14:6 16:7 18:8 11:5 2:1
1,2,4,6: 1:0 10:1 18:2 17:2 16:2 15:2 14:2 13:2 6:1 16:3 10:2 14:3 18:4 4:1 18:5 14:4 10:3 16:5 6:2 17:6 11:4 16:6 13:5 10:4 12:5 14:6 16:7 18:8 11:5 2:1
1,2,6,8: 1:0 10:1 18:2 8:1 14:2 13:2 6:1 16:3 10:2 14:3 18:4 13:3 8:2 15:4 18:5 14:4 10:3 16:5 6:2 17:6 11:4 8:3 18:7 10:4 12:5 14:6 16:7 18:8 11:5 2:1
```
They were computed with integer endpoints on the grid of denominator 2·denominator(τ)·lcm(W). Enumerate j=0,…,floor(w/2)+1 and choose the maximal right endpoint at each step. All possible competing teeth that can touch the reflected domain are in this bank. This suffices to reproduce both certificates.

## A general spacing restriction on strict deletion witnesses

For each speed w choose a deletion maximizer t_w∈[0,1/2]. Every other speed has clearance at least M+g there, while the omitted w has clearance at most M. For w≠v, applying the Lipschitz bounds for their clearance functions at t_w and t_v gives
```
|t_w−t_v| ≥ g·max(1/w,1/v).
```
Order these private witnesses and orient their adjacency path away from a witness of largest speed. Each adjacent edge now pays at least g times the reciprocal speed of its child; the total span is at most 1/2. Thus every strict deletion gap obeys g·(Σ_w 1/w−1/max W)≤1/2. This general bound is separate from (and can be weaker than) the exact interval certificates. It indicates why a single private witness per speed does not in itself certify coverage of the entire time line.

## Archive bridges

- [Tile diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483): coarse labels can agree while edge sets differ. Preserve w:j, not only w, when reading a cover.
- [Fat holes versus thin teeth notebook](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9): finite witnesses have to hit literal excluded sets. The same row supplies the dual endpoints here, without a cutting-plane search.
- [Varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): a one-deletion scalar need not determine the full restriction. These certificates distinguish one witness per speed from one tooth per witness.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) motivates retaining complementary positive and negative witnesses; the [phase-bank alias](https://github.com/eliottcassidy2000/each-problem/commit/5ade5916c0c4122376953e17ba7c871b06c82d8c) explains why these phase marks must depend on the body.

This only certifies the four bodies at the specified mid-gap thresholds, all above 1/14, not a Lonely Runner counterexample or general floor.
