# A Gaussian envelope for the entire common-bit geometric front

Source: Plasma's pinned [geometric_progressions.tex, lines 251–1050](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/geometric_progressions.tex#L251-L1050), especially the many-path lemma and the persistence proof for ratio 4/3. The noncritical argument uses the rotation maximal inequality and dyadic smoothing; the critical one needs common-bit coalescence. We use the actual source lemma's fair-model fourth moment and intermediate expected-representative bound, not independent paths. The source's global Collatz-related premises are not independently established here.

**Theorem (conditional on those fair-model bounds).** In a span of at most 2D steps, distinct deterministic introductions at centered position zero in the source's common-bit model satisfy, with absolute C,c>0,

    P(max_{path,time} |z| > C sqrt(D) + u sqrt(D)) <= C exp(-c u²), u>=0.

Consequently E exp(c' max|z|²/D) is bounded by an absolute constant for some c'>0; for every real p>=1 the L^p norm is <= C' sqrt(pD). The source's fourth-moment result is thus replaced by a full Gaussian-scale envelope, with no sqrt(log D) factor.

## Proof

Set U=max|z|. Use source's proved estimate ||U||_4=O(sqrt(D)), and its intermediate estimate: on any deterministic segment of b>=D^(1/3) steps, among all paths present at its start, the expected number of distinct affine functions at its end is <= C(1+sqrt(D/b)). This counts representatives, not just positions; identical affine functions have identical futures. At each aligned dyadic interval [i,i+b] with i>=b, retaining paths introduced by i-b, the expected number of representatives at i has that bound. Condition on the common-bit history up to i. A single representative's centered displacement over b further bits is a sum of b independent fair ±1/2 increments, even though representatives are correlated. Hoeffding gives probability <=2 exp(-2v²) for displacement exceeding v sqrt(b). The representative list is measurable at i. Summing conditional probabilities then expectations over at most 2D/b aligned intervals yields

    P(M_b > v sqrt(b)) <= C (D/b)(1+sqrt(D/b)) exp(-2v²).

Here M_b is the maximum over those intervals and eligible representatives. No independence of intervals or of representatives is asserted. For b<=2D, put H=2D and choose v_b=2 sqrt(1+s+ln(H/b)), s>=0. Then the sum of these probabilities over dyadic b>=D^(1/3) is <= C exp(-8s), because the polynomial factor in H/b is at most a constant times (H/b)^(3/2) and the remaining power is summable geometrically.

Use the source's aligned cover of each path's time segment by intervals [i,i+b] with i-b at or after introduction. There are O(1) intervals per size: maximal intervals fail to double only at a left or right boundary. First step and all lengths below D^(1/3) contribute at most O(D^(1/3)) deterministically. Outside the single union event above, uniformly over all paths and cuts,

    U <= C D^(1/3) + C sum_{b dyadic<=H} sqrt(b) sqrt(1+s+ln(H/b))
      <= C' sqrt(D)(1+sqrt(s)).

The final sum is dominated by the convergent series sum_{j>=0} 2^(-j/2) sqrt(1+j). Reparameterizing s proves the theorem, and layer-cake integration proves both exponential-square and moment statements. One path alone has centered fair variance proportional to D, so a uniform o(sqrt D) typical scale is impossible.

## Consequence for the critical 4/3 persistence construction

Keep the actual paper's order of limits: fixed grid parameters and fixed C,m, then N→infinity; D'/N→delta=(C-1)/m. The fair-model replacement on full multiplier periods costs exponentially little, as in source step 2. The exceptional mass caused by new starts crossing ±a_* sqrt N is now at most

    C exp(-c a_*²/delta) + o(1)

(after changing constants to absorb the region a_*/sqrt(delta) bounded), instead of O(delta²/a_*⁴)+o(1). The other old-interval/terminal-site comparisons in steps 3–4 still have their original o(1) bounds.

Independently the two-endpoint small-gap event in step 7 has the same exponential bound: a gap starting at >=2a_* sqrt N cannot reach N^0.3 without at least one of the two centered fair walks moving by >=a_* sqrt N/2. The reflection bound or the exponential supermartingale maximal inequality gives C exp(-c a_*² N/D'). It needs no independence between the two endpoint walks. Thus the finite-grid transition TV error in step 5 also improves to C exp(-c a_*²/delta)+o(1), under the source's restart/clock estimates. Summing over m fixed blocks yields a bound C m exp(-c a_*² m/(C-1)) after the N→infinity limit, for these two explicitly identified error terms. This is an exponential mesh refinement estimate, not a statement that every error is uniform in growing m or C at finite N, and not by itself a stronger persistence lower bound.

## Crosswalk

- [Ordered dyadic depth-optimal marked intervals](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/hadamard-dyadic-depth-optimal-marked-sums-exact-order-tariff.md): the aligned interval decomposition has physical pieces, not a mere depth count. Here the representative count replaces the naive all-path count per piece.
- [Smith inspection Gaussian width and log-periodic clock](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/shannon-golden-smith-tail-logperiodic-gaussian-prefactor.md): uniform Gaussian domination, not just local convergence, is what licenses moment/tail passage. Different renewal model.
- [Pascal-deficit Gaussian overlap](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/gilbreath-gaussian-overlap-deficit-threshold.md): name surviving lanes before bounding the union. Here named affine functions are counted, not parity lanes; no inference about prime adjacency.
- [Kaczynski's fixed-count critical gain Gaussian seam](https://github.com/eliottcassidy2000/each-problem/commit/2061d0621ce783eec14410a8746e68987412f204) supplies the analogous need for an integrable Gaussian envelope over thresholds. His bridge conditions on one finite-word total; this one has many correlated introductions and does not condition on a final count.

Next question: can a similar representative census hold under a fixed common parity total, giving a uniform bridge envelope without a sqrt(D) conditioning loss? That requires a genuinely conditional coalescence estimate. No proof of ordinary Collatz convergence.
