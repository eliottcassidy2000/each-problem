# Affine-palette quotient refresh: when forgetting color names removes one coupon

Source: [S108 palette symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/tournaments/PALETTE_SYMMETRY.md) and [S107 colored mixing extension](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-class-counts/nemenyi-colored-refresh-mixing-palette-transition.md). Refresh one vertex's incident edges and its named color independently uniformly, then quotient by simultaneous vertex relabelling and a transitive palette group on q colors (e.g. the affine group AGL on F2^r, q=2^r). The stationary distribution is the pushforward of the labeled uniform law.

## Exact upper coupling after all but one coupon
With K the number of untouched vertices, worst-case quotient TV is at most P(K>=2), for every n,q. Conditional on K=0 the configuration is stationary. Conditional on a fixed schedule with K=1, all edges have been independently refreshed; the sole untouched color is fixed at its initial value and all others are independently uniform. Applying any palette automorphism chosen uniformly from the transitive group sends the fixed value to a uniform color, and conditional on the palette automorphism the other colors remain independent uniform. Thus the projected law is exactly the same as stationarity, even though the named (prequotient) law can differ. This argument uses the actual common palette action; the conclusion may fail for the linear palette group with its fixed zero orbit.

## Large-palette exact profile
If q_n/n²→∞, the above bound is asymptotically sharp. Take the initial tournament monochromatic. If K>=2 there is at least one equal-color pair, an invariant of any palette permutation. Under stationary independent colors that event has probability <=binom(n,2)/q_n→0. Therefore
```
P(K>=2)-binom(n,2)/q <= worst-case quotient TV <= P(K>=2).
```
At t=floor(n ln n+c n), the untouched count converges to Poisson(lambda) with lambda=exp(-c), from the exact factorial moments (n)_j(1-j/n)^t. Hence
```
TV -> 1-(1+exp(-c)) exp(-exp(-c)).
```
This differs from the named very-large-palette profile 1-exp(-exp(-c)): forgetting transitive palette names removes exactly the last required coupon in this regime. The result is not merely inferred from the affine quotient spectral gap 2/n given by S108.

For q_n=n^(alpha+o(1)) with 0<=alpha<1, the S107 named-palette upper bound gives the same t_n=n ln[n/(2 log_2(n/q_n))] location on the quotient. The lower event is a transitive monochromatic untouched set, now with ANY color. The stationary union bound gains only a factor q_n over the prior specified-color bound and still tends to zero when size exceeds (2+delta)log_2(n/q_n), because its negative logarithm is order (log n)^2, while ln q_n=O(log n). Thus quotienting transitive palette names leaves the same t_n+o(n) location there. Intermediate palette scales are left open.

The S108 zero-augmented Hamming8 affine action, S107 named 8/32 character colors, and S79 stabilizer-weighted class projection are separate provenance. Here actual symmetry makes one marked unrefreshed color rigorously invisible, while an equal-color pair is a surviving relation. No uniform-class stationary law or native Hamilton-complement mixing claim is made.
