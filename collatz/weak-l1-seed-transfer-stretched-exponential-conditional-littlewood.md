# Weak-L¹ inverse record counts would expose only stretched-exponential incoming sources

The local [7/4 no-return seed bank](https://github.com/eliottcassidy2000/each-problem/commit/648dfd46d39642a8b53d1113b7a3ffa9a7607520) has count O(X^(1−γ)) below X, γ>0. Its exact physical inverse suffix-record graph and bounded offset are proved in the [last-record theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08). A peer has proposed a uniform weak-L¹ endpoint count from Principia's strict-visit formal count. The following gate isolates a consequence stronger than the earlier logarithmic-depth sieve, **conditional on that uniform count** (the corresponding formal-count scope still requires separate source verification).

Let S be the no-return seed bank. Define σ(u) as the last minimum of 7/4 debt along a never-1 accelerated orbit; it exists because the debt eventually tends to +∞ on such an orbit (all odd states≥3 give uniform gain correction; the earlier first-return argument also constructs the strictly decreasing macrostep terminal). For s∈S, its legal record words enumerate precisely its distinct actual incoming odd predecessors, and their physical ratio s/u is at most G/(1−c0/s), with c0<3 universal. On an escaping component the pinned debt identity additionally gives
\[
p(u)/p(s)=G\,d(s)/(d(s)+O)\ge G/(1+c0)
\]
since 0<=O<=c0 and d(s)>=1, where p=1/d. Thus a uniform weak-L¹ count for either G or the physical reciprocal-debt ratio implies the same type of count for s/u with a universally adjusted constant.

**Conditional count hypothesis.** There exists C such that for every s∈S and 0<t<=1,
\[
\#\{u:\sigma(u)=s,\ s/u\ge t\}\le C/t.
\]
For a finite subset of at most M such u (root included), order the ratios in decreasing order r_1>=...>=r_M. Then r_j<=min(1,C/j), so
\[
\sum_{\text{subset}}1/u\le \frac{C}{s}(1+\log M)
\]
(up to increasing C to at least1). Equivalently a ratio cutoff t>=t0 gives O((1+log(1/t0))/s). This is the unavoidable endpoint logarithm of a weak-L¹ majorant, not a replacement by harmonic summability.

**Stretched-exponential partial result under the hypothesis.** For any 0<δ<γ, the set of actual odd predecessors satisfying
\[
u\le s\,\exp(s^\delta),\qquad s=\sigma(u),
\]
has finite reciprocal sum. Indeed there are at most s exp(s^δ) positive integer candidates, so the per-terminal bound is C(1+log s+s^δ)/s. Sum over s∈S using its power saving: in each dyadic shell [X,2X), the number is O(X^(1−γ)), and its charge O(X^(δ−γ)+X^(-γ)log X) sums over all shells. This argument needs no independence between terminal and incoming path. It is far beyond a fixed multiple of log s steps, though it is a cutoff on actual source height, not duration.

For the actual boundary 1+729u,2+729u, pass from a bad full endpoint to its odd part v. For each v and every prehalving exponent e>=0 at most one of the two adjacent residues equals 2^e v modulo729, and for a positive boundary index u=(2^e v−a)/729 (a=1,2), 1/u≤731/(2^e v). Summing e gives a constant multiple of1/v. Hence restricting the odd endpoint as above gives a harmonically summable subset of actual directed failures under the same hypothesis. All remaining nonsummable directed failure charge must come from odd endpoints more than stretched-exponentially larger than their canonical 7/4 terminal.

This is a conditional quantitative use of weak-L¹, not a proof of its formal-count premise or a full Collatz proof. Even a uniform weak-L¹ count alone does not pay infinite tails; the final source cutoff or an additional semantic restriction remains essential.
