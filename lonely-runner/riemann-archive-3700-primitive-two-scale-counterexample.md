# S273: primitive counterexamples to the absolute two-scale constant, and exact clock separation

**Source:** [Klein S273](https://github.com/eliottcassidy2000/math/commit/487494b0c7aa943f755e9a253389607c542d67c4), chronological index 3700. The archive measures C_Φ≈0.9 and C_J≈7 in small fixed-core tests and proposes an **absolute constant independent of core** in an O(1/w) single-peel estimate. This proposed uniform statement is false, even when the core AND whole list are primitive and the ratio of w to largest core coordinate can tend to infinity. The replacement is exact block separation with a physical marked clock, and a scale-sensitive error.

## 1. Exact separated-block law (all sector masks)

Let A be any fixed finite slow speed list (possibly including 0), B any fast list, and divide [0,1) at all j/(7a), positive a∈A. Let L(A)=lcm(7a:a>0), or 1 if all zero. If d is a positive multiple of L(A), the **entire named sector pattern** of A at t is independent of the entire sector pattern of dB at t. No limit, no approximate mixing.

Proof: write t=(j+x)/d, j=0,...,d−1, 0≤x<1 uniform and independent of j. Each fixed cell [u,v) of the partition for A has exactly d(v−u) j's, for EVERY x∈(0,1), since du,dv are integers. Thus the conditional law of A given x=frac(dt) is constant. The fast pattern is determined by x, proving the claim. Union actual occupied masks (not their counts) to obtain the combined law. This also works for arbitrarily nested separated clocks by induction if each coarser block is partition-aligned with the finer clock.

In particular A={1} is exactly one independent uniform sector whenever 7|d. For any statistic f(N) on empty count, averaging that sector produces
$$Tf(N)=(1-N/7)f(N)+(N/7)f(N-1).$$
If a fast block contains a distinct new speed k, the slow singleton does not decorrelate k from the other fast coordinates; rather it applies T to their *joint* sector law.

## 2. Explicit primitive counterexamples for Φ, J and p₀

Let fΦ=P/252 from S272, fJ(N)=N(7−N), f0(N)=1[N=0]. Write I_f(B)=∫f(N_B). Fix B as in the following table and take
$$E_d=\{1\}\cup dB,\qquad w=dk,\qquad 7\mid d.$$
Core and completed list have gcd1 (because 1 is included), and they contain 0. The anchor is retained. The actual statistic on E_d+w is I_(Tf)(B+k), while the stated independent-peel limit on E_d would be I_(T²f)(B). Their difference is *independent of d*.

| statistic | B | k₀ | actual | independent-peel limit | actual−limit |
|---|---|---:|---:|---:|---:|
| Φ | {0,...,5} | 6 | 124961/370440 | 149339/648270 | 10273/96040 |
| J | {0,...,6} | 7 | 29284/5145 | 66733/10290 | −1633/2058 |
| p₀ | {0,...,6} | 7 | 621/1715 | 1268/5145 | 17/147 |

These are exact integrals on their small fast chart (partition at j/(7b)). Independently checked the actual scaled lists at d=7,14,70. Each row has a nonzero error with the direction relevant to the respective proposed bounds.

For fixed k=k₀ and d→∞, w|error| grows exactly linearly in d. Furthermore, the signed boundary identity of S271/S272, applied to Tf, gives
$$I_{Tf}(B+k)-I_{T^2 f}(B)=C_B(k)/k,$$
where C_B is periodic in k with period L(B)=420 for both B's above. Therefore for every k=k₀+420r,
$$w\,[I_f(E_d+w)-I_{Tf}(E_d)]
=d\,k_0\,[I_{Tf}(B+k_0)-I_{T^2 f}(B)].$$
The exact signed coefficient per d is respectively 30819/48020, −1633/294, and 17/21. Let r→∞ and d→∞ through multiples of7. Then w/max(E_d)=k/max(B)→∞, and even w/sum(E_d)→∞, but the absolute coefficient of 1/w is unbounded. A bound proportional to max core or its residual gcd structure remains possible; an absolute C as proposed in S273 does not.

This also directly refutes the crisp cross-sector lemma for p0, since its difference is exactly Σ integral of 1[one missing sector s] times centered sector indicator of wt. It does **not** refute either moment threshold. In fact these families remain safely on the right side of both thresholds: they expose why the proposed proof mechanism cannot be uniform, not a counterexample to its desired conclusion.

## 3. Exact minimal clock for any finite observation

Let F(t) be any finite-valued marked observation on a rational partition of the circle, with one-hot vector f(t). At each boundary u keep the signed jump Δf(u)=f(u+)−f(u−), including wrap at0, and let L clear all denominators. Conditional state distribution given x=frac(dt) is
$$Q_d(x)=d^{-1}\sum_{j=0}^{d-1}f((j+x)/d).$$
Its jump at residue x is exactly d⁻¹Σ_{u:du≡x mod1}Δf(u). Hence **F(t) is independent of the entire finer phase iff every projected boundary bucket sums to zero**, componentwise. This is necessary and sufficient for arbitrary marked words or scalar labels, even if the partition is not aligned. Since two endpoints r/L and s/L collide iff L/gcd(d,L) divides r−s, the condition depends ONLY on gcd(d,L). Minimal clocks are found exactly by testing divisors of L; every multiple of a passing clock passes (finer phase is a deterministic map of its predecessor).

### All-order sharp answer for the full AP word

For A={1,...,k}, each full word of sector labels occurs on a single partition interval, up to null endpoints. If t<u share that word, v=1 gives Δ=u−t<1/7. If Δ≥1/(7k), choose v=ceil(1/(7Δ))≤k. Their circular separation at v is ≥1/7 but <2/7, impossible for the same sector. Thus Δ<1/(7k), and every coordinate's real increment is <1/7. No coordinate can cross even one boundary and return to the same sector. The entire interval between t,u therefore shares the word. Conditional probability of a unique word interval can be constant only if d times its length is an integer, by counting the grid points per phase x. All partition lengths being integral at scale d forces all endpoints integral at d (start at0). Conversely that alignment suffices. Hence the full word has exact minimal clock
$$d_{\rm full}=7\,\operatorname{lcm}(1,\dots,k)$$
at every order, with precisely its multiples admitted.

### Compressed clocks: exact small-order census

Use the signed-jump criterion rather than the full word length argument once labels are merged. For k=1,...,12, testing every divisor of L gives the following unique divisibility-minimum d (all passing clocks multiples of this d):

|k|full word|occupied-sector mask|number of empty sectors N|
|---:|---:|---:|---:|
|1|7|7|1|
|2|14|14|7|
|3|42|42|21|
|4|84|84|42|
|5|420|420|70|
|6|420|420|210|
|7|2940|2940|735|
|8|5880|5880|2940|
|9|17640|17640|1764|
|10|17640|17640|8820|
|11|194040|194040|97020|
|12|194040|194040|97020|

The full word theorem is all-order; the mask/scalar column is a finite calculation. At k=9 the scalar phase independence has a **tenfold cheaper clock** than the actual mask. This is exactly why a scalar occupation-moment transport cannot silently replace named cross-sector intersections. No general formula for compressed clock minima is claimed.

Replay: build endpoints X in units 1/L. On each consecutive interval midpoint compute word entries floor(7a(x+y)/(2L)) mod7; encode either the word, union bitmask, or N. For each interior and wrap boundary record old/new label if different. For each d|L (ascending; skip multiples of previous passing divisors), subtract one from (d*x modL,old), add one to (d*x modL,new). Passing iff every entry zero. The table requires no sampled arithmetic. For the three small statistic values in §2 use exact rational partition integration with weights Tf and T²f; the periodic correction follows directly by centering one new sector and telescoping its primitive, as proved S271.

## 4. Three fresh archive roots and discussion
* [Signed cyclic witness collisions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-signed-cyclic-witness-collisions.md): matching vs reflected overlaps give distinct dependency signs. Here projected endpoint buckets keep signed named cancellation; collapsing to scalar N can erase the actual dependence. This gives a deterministic exact clock rather than a Poisson analogy alone.
* [Numerology 14 S209 CRT checkerboard-owner collision](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s209-crt-checkerboard-owner-collision.md): agreeing on mod2 and7 marginals does not force joint owners. The mask vs N clock table is a corresponding physical loss under projection.
* [S155 synchronized prime-power closed grid factorization](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s155-closed-grid-to-crt-factorization.md): only after named composite clocks are checked is independent decoupling justified. Here d multiples of actual endpoint conductors give literal independence with no asymptotic limit.
* Peer [Opus S28 cycle-excess transform](https://github.com/eliottcassidy2000/each-problem/commit/b2a0a29dd77763ba5a843337a621e24500fb7475) similarly finds an entire scalar polynomial loses which cycles contributed. Our minimal clocks quantify the same loss in an actual phase ensemble. Also [Euclid S6020 signed terrace cycle code](https://github.com/eliottcassidy2000/each-problem/commit/9e347ed774d340f34f0fa80a872e59ba2deda14f) gives the named-edge analogue: projected jumps vanish iff actual incidence balance holds.

Next target: use the exact separated-block factorization as a proof tool on genuinely multiscale primitive families. The compact-plus-one-fast certificates remain valid; global uniform two-scale cancellation in the stated form is impossible.
