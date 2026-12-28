# Chronological transfer 378/5415 — all-length directed-cycle bias polynomial

Source index 5023: [Session28 synthesis](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022), in particular [triangle fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/session28-lorentzian/TRIANGLE_FIBRES.md). Import the unbiased independent-edge expectation and exact disjoint-triangle formula; extend its carrier to cycles of every length.

In an n-vertex tournament choose a named oriented simple cycle of length L>=3, L<=n. Bias each of its L edges to agree with that orientation with probability (1+x)/2, |x|<=1; keep all other edges independent fair. All expected scores stay centered because each selected-cycle vertex gains on one outgoing and loses on one incoming edge. Write κ=H/(n!/2^(n-1)).

Expand the product of one-edge orientation factors in each Hamilton vertex word and average. A selected subset of biased edges contributes only if its underlying components are paths; the entire cycle cannot occur in a Hamilton path. A component with odd edge length cancels between its two possible traversals, while an even-length component has both terms +1 times its bias power. For a proper subset with 2r selected edges in t nonempty even runs, the number of cyclic binary subsets is
    M(L;r,t)= L/t * binom(r-1,t-1)*binom(L-2r-1,t-1).
Indeed choose the first run (L choices), distribute r positive half-lengths among t runs, distribute L-2r positive zero gaps among t runs, and divide by t choices of initial run. Valid t<=min(r,L-2r), 1<=r<=floor((L-1)/2).

Contracting the t runs leaves n-2r blocks/singletons, and the two orientations per run give 2^t (n-2r)! Hamilton words. Therefore the exact normalized expected count is
    E κ = 1 + sum_(r>=1,t valid) M(L;r,t) 2^t x^(2r)/(n)_(2r).
Every nonconstant coefficient is positive. For L=3 this is 1+6x²/[n(n-1)] as inherited. L=4 gives 1+8x²/(n)_2; L=5 gives 1+10x²/(n)_2+10x⁴/(n)_4; L=6 gives 1+12x²/(n)_2+(12+12)x⁴/(n)_4. This is an independent-edge ensemble identity, not a deterministic score-fiber monotonicity theorem.

For disjoint vertex-supported biased cycles of lengths L_i with parameters x_i, multiply their formal selection generating polynomials with term M 2^t x_i^(2r) z^(2r), including 1; then replace z^d by 1/(n)_d. This is exact because contraction does not mix marked components. It specializes to the existing disjoint-triangle result. Overlapping cycle supports need additional compatibility and are not covered.

Peer [full odd-cycle co-coverage](https://app.slack.com/archives/C0CR5PHT4LR/p1798445099950309) retains actual support, here the run shape similarly survives the orientation sum. Archive lenses: [cycle sigma pairing](https://github.com/eliottcassidy2000/math/commit/f29d7762646a196bb1b969ed1a20039971ecebe3), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [single cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0).
