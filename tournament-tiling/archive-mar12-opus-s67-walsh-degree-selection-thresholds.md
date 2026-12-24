# The first Walsh degree that finds the winner need not reconstruct the objective

[Opus March 12 S67](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5) observes the degree-four mass rising at primes 7,11,13,17 and claims a link with which circulant maximizes H. The new order-17 computation separates two different thresholds. On the complete 256-board circulant cube, truncating Walsh degrees above four already selects the unique maximizing *multiplier orbit*, but only degree six gives the right objective as a function. Quadratic truncation loses 183,110,570 actual paths at its maximizers.

| Highest retained degree | Maximum of projected function | Actual H on all projected maximizers | Labelled maximizing orientations |
|---:|---:|---:|---:|
| 2 | 13566391828.75 | 13506158929 | 16 |
| 4 | 13666659407.625 | 13689269499 | 16 |
| 6 | 13689269499 | 13689269499 | 16 |
| 8 | 13689269499 | 13689269499 | 16 |

There is no degree-eight contribution at all, despite eight physical chord variables. This is exact rather than small. Unnormalized squared Walsh energies at degrees 2,4,6 are 10492790347194551296, 125302510147138698240, 53745218566522303488. Order 15 gives a contrast (see [S62b](archive-mar12-opus-s62b-exact-walsh-scale-reversal.md)): the quadratic share returns to 63.2%, but still selects the wrong board. Thus a large energy share is not a certificate of selection, and selecting the winner need not mean preserving the value, let alone preserving H at every board.

## Why degree eight vanishes at 17

A generator g of F_17* acts on the eight oriented antipodal chord coordinates by a signed permutation. The underlying permutation is one cycle of length eight and applying g eight times gives −1, which negates every marked chord. Hence the product of the eight signs in one application is −1. The only degree-eight character, the product of all eight coordinate signs, is negated by this automorphism of the cube. The invariant function H is orthogonal to it. More generally whenever the number m of chord variables is even at prime order, the same generator argument kills the top degree m. When m is odd the top degree vanishes by global converse (which kills all odd degrees). This gives the structural zero without relying on the finite transform.

For replay, obtain the 16 exact H values and multiplier representatives from [S63](archive-mar12-opus-s63-multiplier-orbit-split.md), expand them to all 256 boards, and use the S62b integer butterfly. To compare projections keep degrees ≤d and apply the butterfly again; the resulting numerator is 256 times the projected value. No fitted additive-energy model is required.

Archive roots: S63's orbit split, S62b's finite entropy/selection distinction, and S56b's spectral inverse up to scaling. Degree-six recovery here is a finite statement about the order-17 cube, not a general bound on which degrees suffice to select or count.