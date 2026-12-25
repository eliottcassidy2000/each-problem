# Transfer 367 / Boxeph S96: peeled section resonance, with detuning retained

Source: [S96](https://github.com/eliottcassidy2000/math/commit/cc201780445de3268ee74be3c84953946971b488), HYP-7505. The archived assertion O(r) for the weighted square sum does not follow merely from an O(r) bound on the endpoint sum; the latter would give O(r^2). For a fixed frame, the following exact asymptotic corrects the off-resonance argument.

Fix a finite integer frame F, number of sections h>=2, and a section predicate g(x,y) depending only on floor(h{f x}) for f in F and floor(h y). For the archive h=7, F={1,...,6}, g=1 iff the frame plus the y-section occupy exactly six labels and omit s. Partition [0,1) into finitely many half-open frame intervals I on which g is constant as a function of x. Write g_I(c) for the value at section c and delta_I(c)=g_I(c)-g_I(c-1 mod h). At scale t integer put f_t(x)=g(x,{tx}), with endpoint sum S_t(m)=sum jumps epsilon exp(2pi i m x). Define Q_t(w)=sum_{l !=0}|S_t(lw)|^2/l^2, integer w.

**Theorem (uniform nonresonance criterion).** If for each fixed positive l,
 t ||l w/t|| -> infinity, then Q_t(w)/t^2 -> 0. More quantitatively for any integer K>=1 the normalized sum is bounded by a frame-dependent constant times
 1/K + 1/t^2 + sum_{l=1}^K min(1,1/(t||lw/t||))^2/l^2,
where at zero distance the minimum is 1.

Proof: except O_F(1) frame cuts, jumps in each I occur at x=(j+c/h)/t, with coefficient delta_I(c). Sum over the consecutive integer j with x in I. The geometric sum is bounded by min(t+1,1/||m/t||) up to an absolute factor; when distance is zero use length. Frame cuts contribute O_F(1), including coincident cuts. The uniform bound |S_t(m)|=O_F(t) controls all harmonics beyond K since sum_{l>K} l^-2<=1/K. This proves the displayed bound and the limit by first taking t large, then K large. In particular irrational limiting w/t works, as does rational limiting a/b with |bw-at|->infinity (while w/t->a/b).

**Resonant detuning law.** Suppose w/t->a/b reduced, and bw-at=k is a fixed integer along a subsequence (so w=a t/b+k/b). For l not divisible by b, S_t(lw)/t->0. For l=bj, the limit is
 sum_{I,c} delta_I(c) exp(2pi i ja c/h) integral_I exp(2pi i j k x) dx.
Hence Q_t(w)/t^2 converges to 2/b^2 times sum_{j>=1} of the squared magnitude of this expression divided by j^2. Inserting the exact grid x=(r+c/h)/t gives an ordinary Riemann sum for each fixed j, since ja*r is integral; the same O(t) bound justifies dominated convergence. Dependence on k is essential: at k=0 only interval lengths remain, while at k!=0 actual endpoints matter. For k large the bound on each integral is O(1/(j|k|)), hence the limiting energy is O_F(1/(b^2 k^2)).

The classification is for a fixed frame, not uniform in a growing frame, and the limiting energy may vanish even on a resonant rail. It is an exact alternative to assuming that a nearby rational slope alone determines cancellation. No LRC(14) implication until a suitable global density estimate has been established.

The peer's [first-hit renewal](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706) uses the same distinction: matching slopes is insufficient, and the integer intercept remains in the transition. Here the detuning is not a Collatz descent claim; it is a Fourier phase mark.