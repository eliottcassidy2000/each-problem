# Diffusive burn-in upgrades affine-join observer scale to X^{o(1)}

## Theorem

For either signed shortcut on 2-adic integers and initial affine relation Y=3^d X+c (d>=0, c integral), set u=c/3^d. For Haar-uniform X after any specified initial parity bits are exhausted, the first exact affine joining time T satisfies the uniform bound
\[
 \Pr_{d,c}(T>N)\le C\min\left(1,\frac{1+d+\sqrt{\log(1+|u|)}}{\sqrt N}\right)
\]
with absolute C (equivalently use min(1,C times the ratio)). In particular for physical shifts h, d=0,c=h, all shifts h<=exp(o(N)) coalesce by N with probability tending uniformly to one. The scale of this growing bank cannot be replaced by arbitrary exp(O(N)) horizons: h=2^N forces N same-parity steps with nonzero offset and cannot join by N. This is a statement about uniform affine-certification horizons, not a lower bound on prediction accuracy.

For actual positive integer n on any interval of length X, a synchronous-join-invariant label f has
\[
 \sup_{0\le h\le H}\Pr[f(n+h)\ne f(n)]\le C\left(\sqrt{\frac{1+\log(1+H)}{\log X}}+X^{-1/2}\right).
\]
Hence the full residue/label empirical joint law is asymptotically independent in total variation uniformly for any growing modulus q=X^{o(1)}, and almost all sliding windows of length X^{o(1)} are nearly uniform in their own anchor label. This improves the earlier exp(o(sqrt(log X))) range. It does not assume that any basin has a positive density or that cycle labels are exhaustive.

## 1. The terminal bound to be reset

The [sharp physical joining tail](https://github.com/eliottcassidy2000/each-problem/commit/ee8af5662415779091513011c961ef87b672ea5e) and [logarithmic entrance debt proof](https://github.com/eliottcassidy2000/each-problem/commit/1c6602c45b63f52e45673f95c76aef477cbd3bbb) give, for a fixed fractional s in (0,1),
\[
 \Pr_{d,c}(T>N)\le C_s\left[
 \frac{1+d+\log(1+|u|)}{\sqrt N}
 +\frac{1+\log^2(1+|u|)}{N}\right].
\]
The relevant uniformity is in actual state (d,c), not just a preselected input: the positive-gap first-return offset moment is at most its initial fractional moment plus a constant independent of d, since the terminal Green suffix weight is bounded by 2k lambda^k. The zero-gap compact-set entrance has logarithmic cost, and first squared-log drift prices all zero-gap waiting. The terminal height cutoff costs linearly in d. These facts are proved at the cited links. Reflection of the input transfers the minus-rail formula to the plus shortcut.

## 2. Burn in the offset, keep the diffusive gap

The proof of [almost-sure affine coalescence](https://github.com/eliottcassidy2000/each-problem/commit/b965642a4a7a487380562df1534df62dea5d2774) starts with a deterministic-time moment law E[V_next|state]<=lambda V+B, V=|c/3^d|^s, lambda=((1/2)^s+(3/2)^s)/2<1. Set s=1/2 for definiteness. Keep absorption as zero. At a physical step of the relation walk, d stays fixed on equal parities, moves symmetrically by ±1 on mismatched parities at d>0, and moves to 1 on mismatched parities at d=0. Therefore E[d_next²|state]<=d²+1 at every step, with equality when mismatch occurs. This uses the one unread fair bit and does not claim independence between offset and gap.

Choose the deterministic burn-in t=ceil(log(1+V_initial)/(-log lambda)); then
\[
 E V_t\le 1+B/(1-\lambda),\qquad E d_t^2\le d^2+t.
\]
In particular E d_t<=sqrt(d²+t). For fixed s, log(1+|u_t|) and its square are each bounded above by C_s(1+V_t), so both expectations are bounded independently of the initial state. If t<=N/2, condition on the literal state after t steps, apply the uniform terminal bound of section 1 for the remaining N-t, and average. This gives
\[
 \Pr(T>N)\le C_s\frac{1+\sqrt{d^2+t}}{\sqrt N}
 \le C_s'\frac{1+d+\sqrt{\log(1+|u|)}}{\sqrt N}.
\]
The case t>N/2 is handled by 1: for N sufficiently large, log(1+|u|) is then bounded below by a fixed multiple of N (using log(1+|u|^s)<=log 2+s log(1+|u|)). Small N is absorbed in C. This proves the theorem. It is crucial that the burn-in duration grows logarithmically but the typical gap grows only as its square root; recording just an absolute gap bound would lose the improvement.

For the exact slow initial shift c=2^N at d=0, each of the first N steps has equal parities. On an even step its offset halves, and on an odd step it is multiplied by 3/2 (no additive term at zero gap). The offset after N is the nonzero odd integer 3^B, where B counts odd steps. Hence affine coalescence is impossible by that horizon for every input. This shows why no uniform finite-time conclusion can cover all exponentially large shifts without a relation between exponent and time.

## 3. Transfer to actual integers and observers

For a fixed shift h, the event of affine joining by N steps is a union of classes mod 2^N; the same-time horizon applies to both actual orbits, because shortcut parities through N steps are determined by the residue. Count failures over an arbitrary positive interval of X integers. The incomplete modulus grid contributes at most 2^N/X, and the uniform Haar shift bound with d=0, |u|=h supplies the rest. Take N=floor(log2 X/2). For label f satisfying equality on synchronous joins, a label difference requires failure of the join certificate. Thus the claimed bound is uniform in interval location, choice of label, and shift.

Apply the earlier random-shift product coupling: n uniform on the interval, J independent uniform on 0,...,q-1. Then (n+J mod q,f(n)) is exactly independent with the empirical label law. Replacing f(n) by f(n+J) costs at most the uniform mismatch bound; replacing n+J by n in both coordinates contributes at most (q-1)/X in variation distance. It follows that
\[
 d_{TV}\le C\sqrt{(1+\log(1+q))/\log X}+O(X^{-1/2}+q/X).
\]
This tends to zero for q=X^{o(1)}; at q=X^delta it is at most O(sqrt(delta))+o(1). This bounds predictive advantage for every deterministic or randomized residue-only classifier above the best constant classifier. No limiting empirical distribution is needed.

Likewise for a sliding window of size H, average the disagreement indicator with its anchor over the random shift 0,...,H-1. Its mean over all anchors is bounded by the uniform mismatch probability. Markov implies all but its square root fraction of anchors have disagreement fraction at most that square root. At H=X^{o(1)}, both tend to zero. Unlike entirely synchronized window results, this is near-homogeneity, not complete label constancy.

## 4. Historical lenses

- [Moderate-band and scale-sensitive decay](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e): the actual scale matters when optimizing a uniform observer bound; fixed-bank asymptotics are inadequate.
- [Tournament cellular automata and deletion-contraction pruning](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0): different basins can survive identical short reads; carry the physical recurrence rather than assuming their sizes.
- [Full folded divisor board](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1): retain the full residue observer rather than a scalar count. Here product-law coupling controls the whole label/residue table at once.

The [independent audit and actual growing sparse windows](https://github.com/eliottcassidy2000/each-problem/commit/a7d6c5b817be5002f618d609dddb0ec853afcc41) and [earlier fixed-bank result](https://github.com/eliottcassidy2000/each-problem/commit/688a9dbd64cc3c43a6b8b0b38ae8231c786d7815) concern the complementary integer/sparse-exponent transfer. Here h is an additive shift of the seed integer itself, not a difference of sparse exponents; the latter has gap proportional to exponent shift. No deterministic Collatz proof follows.
