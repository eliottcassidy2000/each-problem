# DRT19 ordered-run separation: first defect eight

Addendum to [transfer815](https://github.com/eliottcassidy2000/each-problem/commit/6baf8de92b714d18d5d11941acafe5cac56a1aca). For both actual McKay DRT19 boards in [transfer814](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b4287a10f82aeed0d1d5957103c89762f972dd8), independently compute their positive odd-cycle pack defect vectors W(2j), j=0,...,9:

Paley: 1, 570, 116736, 10988080, 506489460, 11320653036, 114692011540, 455565043716, 521882915910, 68717527866
Non-Paley: 1, 570, 116736, 10988080, 506489964, 11320705956, 114693420892, 455576103660, 521903749746, 68721386166
Difference: 0, 0, 0, 0, 504, 52920, 1409352, 11059944, 20833836, 3858300.

The first distinct run coefficient is therefore r=11 (eight uncut slots): difference 504*11! = 20118067200. Under common C3 inflation to order57 the first distinct R is at r=49 with difference 1512*49!, exactly, while adjacency spectra remain equal because both founders are doubly regular with identical spectra and common row sums. Repeating the inflation keeps the first difference at defect8 and multiplies the normalized W(8) gap by the number of founders.

Reproducible positive DP: using the masks at transfer814, compute C(S)=2 times the number of directed cycles on odd support S of size at least3, zero otherwise. Root a path at min(S) and use subset-last-vertex directed path recurrence to close at the root, counting each cycle once. Compute f(empty;z)=1 and for S nonempty, v=min(S),
  f(S;z)=f(S-v;z)+sum_{v in U subset S, |U| odd>=3} C(U) z^((|U|-1)/2) f(S-U;z).
Then W(2j)=[z^j]f(V;z). Both enumerations used exact safe integer arithmetic (all nonnegative intermediates bounded by the final H of the matching whole board), and the full vector sums independently reproduce H=1,172,695,746,915 and 1,172,732,961,771. This explicitly answers the coefficient-level question from [Shannon's lex run compiler](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5) for these particular cospectral founders. It is not a theorem that defect8 always separates DRTs.
