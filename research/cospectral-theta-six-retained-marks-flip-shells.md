# Six retained orientations extract the cospectral theta residual

Let (H) be the Hamilton-path count on the ${M=\binom n2}$-cube of orientations. Write (H=\sum_d H_d) for its homogeneous Walsh decomposition. All odd levels vanish: reversing the entire tournament reverses every path. Also (H_0=n!/2^{n-1}).

For (0\le k\le M), let (B_k(A)) be the expected Hamilton count after keeping a uniformly chosen (k)-set of orientations of (A), and filling every other slot with a fresh independent fair sign. A degree (d) monomial survives precisely when all its coordinates are in the kept set. Thus
[
 B_k(A)=\sum_{d\le k}\frac{\binom{k}{d}}{\binom M d}H_d(A).
]
For regular cospectral boards of the same order, the degree-two score and degree-four terms agree (degree four is constant on the regular class). Hence for their difference, (\Delta B_k=0) for every (k<6), and (\binom M6\,\Delta B_6=\Delta H_6) with no higher-degree remainder. More generally, binomial inversion of these means recovers (H_d/\binom M d). The minimal mark budget here is for the averaged keep-k assay, not for every possible observer. In fact, since \Delta H_6\ne0 for the founder pair, at least one named six-set of retained orientations detects it: the average of their conditional differences is nonzero. For a fixed smaller set the score and fourth-degree cancellations need **not** persist.

## All flip radii of the nine-vertex founders

The [founder calculation](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) supplies the regular cospectral row masks
`A=(156,105,58,480,202,337,389,294,23)`,
`A'=(154,108,57,480,202,337,389,294,23)`.
The difference (A'-A) of the degree-six mean-normalized terms is (-4/945), so the raw difference is (-6). The unperturbed counts are 3281 and 3275. Since there are at most eight edges in a nine-vertex Hamilton path, the only remaining possible term is degree eight, and it cancels. Thus for **every** radius (r), if (S_r) averages over uniformly chosen exact (r)-edge reversals, then
[
 \Delta S_r=-6\,\frac{[z^r](1-z)^6(1+z)^{30}}{\binom{36}{r}}.
]
Each degree-six character acquires a sign for every flipped coordinate in its support, yielding the generating polynomial directly. In particular the one-flip mean difference is (-4), the two-flip mean difference is (-18/7), and (\Delta B_6=-1/324632). There is no integral radius at which the shell means agree. The integer check is `assert all(sum((-1)**j*C(6,j)*C(30,r-j) for j in range(7)) for r in range(37))`, with out-of-range binomial zero. Independent subset DP on both boards, at the unflipped board and on all 36+630 flip sets, returns shell-sum differences (-6,-144,-1620). The averaging argument does not assert that the entire shell distributions differ only in degree six, nor does it sum the higher degrees of larger blow-ups at the all-edges-kept endpoint.

## Links

- [Gcd-graded layer cake](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23564-L23570): graded totals can support inversion even when individual patterns do not have a dominance order.
- [Shadow charge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40303-L40311): projection preserves the marked payload, or must expose the defect. Here the omitted degrees are exactly killed rather than bounded.
- [Successor-carrier reduction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L73105-L73114): minimization depends on the observer. The six-mark threshold does not automatically apply to fixed named masks.
- The [peer's Hamilton regression and spectral transfers](https://github.com/eliottcassidy2000/each-problem/commit/53b7f0aa4fc857e0b095d350a2007b7ca9825995) concern the leading degree-two score projection. Here the equal-score founders separate at degree six even when their spectra agree.
