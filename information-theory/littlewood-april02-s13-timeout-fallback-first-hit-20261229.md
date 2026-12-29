# S13 — timeout first-hit resource law and optimal fallback ordering

Transfer 1460, reconciled index1196/raw1197. Primary [Opus April2 S13](https://github.com/eliottcassidy2000/math/blob/581f1b16524baf467c2437f208205b76ba49e2f8/04-computation/tc_unified.html). The source intends native decoding first, 3-second timeout, then largest candidate embedded preview. The audit concerns those historical code paths; no claims about present browser capabilities or actual RAW/HEIC sensor data.

## 1. Named explicit revocation count

The native branch creates one object URL before awaiting Promise.race(image promise,3000ms rejecting timer). On successful await it revokes the URL before canvas drawing; if the await rejects or times out, its catch jumps to extraction without revoking that URL. The timer is not explicitly cleared on native success and losing image work is not explicitly canceled on timeout. This is explicit lifetime bookkeeping in the source, not measured browser heap or a guarantee that an implementation never reclaims memory.

The fallback scans the same greedy marker-bank grammar as S10, sorts by size, and tries each candidate with a plain await on the image promise. Successful awaits revoke their URL before drawing; failed image awaits jump to catch without revoking. The fallback has no per-candidate timeout: an unresolved image promise can block every subsequent candidate. S13 does remove the literal 800px RAW-preview cap and applies scaleDown in both branches.

Thus for an invocation where native creates a URL and rejects before revoke, and f fallback candidate image awaits reject after URL creation but before revoke, with no pending candidate remaining, exactly 1+f created URL handles lack explicit revocation. Add one if another created fallback candidate is still waiting. A later drawing error after successful revoke is not counted. The maximum for N input bytes among completed invocations of this rejection pattern is at most 1+floor(N/1001), from S10's exact disjoint candidate count; marker arrays with floor(N/1001) disjoint padded blocks and a hypothetical rejecting image decoder attain this as a control-flow count, not a statement that real valid previews always fail.

Extracted handleFile unchanged and used a minimal synthetic Image/URL/Blob/DOM event harness, with candidate marker banks of sizes 0..12, native success/error/timeout, and every possible first successful fallback position or no success. All 273 combinations match the count and selected-branch completion. No user images were needed. A finally clause per created URL plus explicit cancellation/timer ownership and an outer generation guard are distinct potential repairs; they do not turn the delimiter scan into a structural JPEG parser.

## 2. Mathematical native timeout law

Consider a single native attempt with settlement time T (may be infinite), survival S(t)=P(T>t), and successful-settlement subdistribution F_s(t)=P(T≤t and success). Let C>0 be a fixed expected generalized cost of the fallback, including time and any penalty for returning a lower-quality result, assumed independent of the previous attempt. For a deterministic timeout τ under this model,

J(τ) = E[min(T,τ)] + C[1−F_s(τ)].

For an absolutely continuous settlement/time law on finite times,

J'(τ)=S(τ)−C f_s(τ)=S(τ)[1−C h_s(τ)],

where h_s=f_s/S is the *successful settlement hazard*, not the hazard of any outcome. A finite rejected native attempt also invokes fallback, so replacing F_s by the total settlement CDF would not be valid. General optimal thresholds may be found by comparing endpoints and interior roots, not assuming three seconds is optimal. The formula is a decision model; neither C nor the distribution below is estimated from S13's anecdotal results.

For exact example, native succeeds eventually with probability p∈(0,1), conditional time exponential rate μ>0, and never settles otherwise. Then S=1−p+p e^(−μτ), f_s=pμ e^(−μτ), and

J'(τ)=1−p+p(1−Cμ)e^(−μτ).

If Cpμ≤1, J is nondecreasing and the minimum is immediate fallback. If Cpμ>1, the unique positive minimum is

τ*= μ^(−1) log[p(Cμ−1)/(1−p)].

This follows since the negative exponential term increases toward zero while the positive constant remains. For p=1 pure exponential: Cμ<1 chooses immediate fallback; Cμ>1 chooses no finite timeout; equality gives a constant objective. Example p=.8, μ=1, C=5 gives log16≈2.773 seconds; p=.9, μ=.1, C=100 gives 10 log81≈43.94 seconds, while p=.5, μ=.2, C=5 chooses zero. These are controlled theoretical contrasts, not recommendations about a particular modern browser.

## 3. Exact fallback ordering law

S13 always tries candidates in decreasing byte length. Compare instead a required bank of independent attempts, with success probability p_i and expected elapsed attempt cost c_i>0 conditional on reaching i, stopping after first success or exhaustion. For any fixed prefix/suffix, the difference between the expected costs of i then j versus j then i is proportional to

c_i+(1−p_i)c_j−c_j−(1−p_j)c_i = c_i p_j−c_j p_i.

The later common continuation is reached with identical probability in both orders. Thus descending p_i/c_i minimizes the expected cost (positive-probability zero-cost attempts can be placed first). A byte-size order need not minimize time: if a larger candidate has p=.1,c=10 and smaller candidate p=.9,c=1, larger-first costs 10.9 versus smaller-first 2.0 in this model.

For quality-aware generalized utility, let b_i be the expected benefit conditional on i succeeding and subtract attempted costs; optional stopping has outside value zero. For p_i,p_j>0, the gain of i then j relative to j then i, conditional on reaching the pair, is

p_i p_j [(b_i−c_i/p_i)−(b_j−c_j/p_j)].

Hence order by decreasing score b_i−c_i/p_i; as optional tails, attempts with nonpositive score can be omitted. Zero-probability attempts with positive cost are omitted. This follows by adjacent swaps and deleting nonpositive-score suffixes; a positive-score independent attempt before the empty suffix raises utility, so all positive scores may be retained in sorted order. The result does not equate compressed byte length to decoded image quality, and dependencies between candidate decode outcomes would require a different conditional policy.

## Cross-index and scope
* [S10 greedy marker bank and first-hit law](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0): separates named candidates from the parser's nearest marker.
* [S12 result collector](https://github.com/eliottcassidy2000/each-problem/commit/402915dedaf0923ba68c9b5ad8a48c9706f7ed9b): catching failures does not cure unresolved attempts.
* [S1 exact adaptive escape hazard](https://github.com/eliottcassidy2000/each-problem/commit/7a541c90a63dcae44636787d4c4b4700a602b7d5): an optimization threshold depends on the actual stopping hazard, not a fixed global constant.
* Peer [marked word-bank named exit](https://github.com/eliottcassidy2000/each-problem/commit/bd50620c2f2b67d754671dfec67fa12ee0fac755) similarly separates time from the name of the successful object. What is optimal for the first-return clock need not be optimal for a marked benefit.

Independent review passed the explicit URL accounting, source fallback behavior, timeout law including p=1, and adjacent-swap criteria under the stated probabilistic assumptions. The models are exact and illustrative, not measurements or a universal codec throughput result.
