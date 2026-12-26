# A moving small-slope window for ordinary Collatz least ancestors

Let μ(z) be the least positive odd ancestor of 2z for units z, and λ(z) the [associated slope infimum](https://github.com/eliottcassidy2000/each-problem/commit/544f5db939b426138a2bdc44163e082ca5938557). Put W(z)=z/μ(z) on units and 0 otherwise, counting with normalization 1/X over 1≤z≤X. There is an unconditional moving-window bound
```
X^(-1) #{z≤X : W(z)>1/τ} ≪_β τ²
uniformly for X^(−β)≤τ≤1,  for every fixed β<0.0201137….
```
Consequently for 0<s<2 and any such β, the empirical moments **truncated at W≤X^β** converge to the finite Haar s-moment. This leaves the outlier range W>X^β uncontrolled; in particular it does not give the untruncated uniform-integrability criterion for orbit boundedness.

## Widen the cooling proof in two steps

Use α=log(2)/log(3), I=αlog(2α)+(1−α)log(2(1−α)), and b=log(α/(1−α))/log 3. In the [cooling transfer](https://github.com/eliottcassidy2000/each-problem/commit/9acd2522c0d5c4db797b4aa186a9324796b38af0), set J=floor(log₂X) for the physical cooling check, R=floor(log₃X) for the inverse menu, and κ=min(τ/2,1/4). For z≥sqrt(X) surviving without a visit ≤κz up to J, the multiplicative correction is exp(O(J/(κsqrt(X))))=1+o(1) uniformly for τ≥X^(−β). Such a parity word needs at least αJ+log₃κ−O(1) odd steps. Chernoff at α gives a physical upper count O((X+2^J) e^(−IJ) τ^(−b)), plus O(sqrt(X)) for smaller z. Each word lives on one residue class mod 2^J.

A late strict inverse owner of m≥sqrt(X) is still comparable to τz uniformly: the first-crossing multiplicative overshoot is bounded by 3/2 and the reciprocal product is 1+o(1) uniformly for such owners. The argument that at most J+1 cooling targets can belong to a single owner uses a ratio band of width <1.6 and κ/τ≤1/2, so stays uniform as τ shrinks. There are O((τX+2^R)e^(−IR)) such owners with a prefix of R shortcuts not yet dropping, by the parity estimate. Owners between a fixed large bound and sqrt(X) give O(Jsqrt(X)) total by multiplicity. Bounded owners give O(1/τ) targets in total because the universal reciprocal product bound implies z≪m/τ. Thus the late-owner loss has all these terms multiplied by at most J+1 where appropriate.

Finally the finite guard does not cost an additive *full period*: it has period 3^R, and an incomplete period contributes no more than the **number of safe addresses in a full period**. Its Haar crossing mass is at most τ² by the first-crossing tilt, so the finite failure count is at most (X+3^R)τ². Summing the bounds gives O(Xτ²) on the moving range whenever
```
β < min( I/[log(2)(2+b)],  I/log(3),  1/4,  1−log(2)/log(3) ).
```
The first quantity is the stated 0.02011371438… threshold; the strict inequality absorbs the J factors. For large τ fixed, use the trivial count if necessary. The minimal odd receipt of 2z can be taken distinct up to its final halving, so the global reciprocal-height bound gives λ(z)≤C μ(z)/z for an absolute C, including small roots. Thus an unusually small μ(z)/z forces a small slope at the same scale (with a fixed enlarged threshold); this proves the advertised bound for W.

## Truncation, the critical window, and what a divergent orbit would force

For any s<2 the portion T<W≤X^β has mean s-moment O_s(T^(s−2)) by layer cake (or summing geometric bands). The full weak limit already holds on each fixed bounded window. Letting T grow proves the truncated-moment assertion. There is also a contrasting critical result: for these β the mean of min(W,X^β)² is between a positive multiple of sqrt(log X) and O(log X). The upper bound is the moving-window estimate. For the lower bound use the [bounded-carry typical crossing calculation](https://github.com/eliottcassidy2000/each-problem/commit/b87bdeacc199a89fa7afaadfc5c6bcd39b3e3b98): for each τ it puts ≥cτ²/sqrt(1+log(1/τ)) mass in a single finite depth h=log₂(1/τ)/(log₂3−4/3)+O(sqrt(log(1/τ))). For τ≥X^(−β) this h is below log₃X for large X, because β<1−4/(3 log₂3). Thus a full-period lower count transfers at least half that mass uniformly. Since W≥1/λ, integrate the resulting lower tail to get the square-root logarithm.

The only remaining contribution to full uniform integrability at s=1 is the *extreme* set W>X^β, whose least sources obey μ(z)<z/X^β≤X^(1−β). An unbounded orbit of a fixed seed m would eventually hit arbitrarily large eligible landings here and contribute at least 1/m to the empirical reciprocal tail along that subsequence; for s>1 its single contribution diverges. The result isolates the moving cutoff but does not bound this extreme-low-source tail or exclude unbounded orbits.
