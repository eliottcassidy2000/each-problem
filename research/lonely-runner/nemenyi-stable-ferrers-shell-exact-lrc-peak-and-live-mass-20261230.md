# Exact lonely-runner maxima and live windows in every stable Ferrers deficit shell

30 December 2026. A physical consequence of the [stable strict-triple Ferrers theorem](https://github.com/eliottcassidy2000/each-problem/commit/697789572dfd2f5d912cf1c86c5045b69eaec8eb). This proves the lonely-runner inequality (and its exact maximum) for a restricted but infinite family at every fixed triple-count deficit.

Fix D>=1, n>=10D+3, and an n-site positive integer speed list of strict-triple deficit <=D, normalized by its common dilation. Let λ be its unique checkerboard Ferrers partition, and h=length(λ) (zero for the empty partition). The first missing positive speed is
  q=n+1−h.
Indeed the nonzero tail displacements form a suffix of length h, and the first displaced site leaves the missing value q. Because h<=2D+1 and max(v)<=n+2D+1, we have max(v)<2q. Also all 1,...,q−1 are present.

## Full exact maximum and all maximizers

Let M(A)=max_{t∈[0,1]} min_{v∈A} ||vt||. Then
  M(A)=1/q=1/(n+1−length(λ)),
and the complete maximizing set is {a/q: 0<a<q, gcd(a,q)=1}.

Proof: for any t, among the q circle points 0,t,...,(q−1)t some cyclic gap is <=1/q (if there are duplicates the bound is immediate). Their differences are listed speeds, giving M<=1/q. At t=a/q with gcd(a,q)=1, no normalized speed is divisible by q: q is absent and max(v)<2q. Therefore every ||vt||>=1/q and the upper bound is attained. Conversely to attain it, all pairs of the q circle points must be separated by >=1/q. Their q cyclic gaps are then all equal 1/q, so the points are exactly the regular q-gon, and t has the asserted reduced denominator. For a speed dilation by a positive integer g, replace t by gt mod1, preserving the maximum and lifting the peak set.

Thus the full LRC inequality is proved on every fixed-deficit stable shell; equality at the ordinary threshold 1/(n+1) is equivalent to empty λ, i.e. exactly the AP up to dilation. All other members have strictly positive live mass at that threshold, by continuity about a peak. The peak height and multiplicity φ(q) read only partition length rather than its entire shape.

## Exact physical live-window mass in O(D² n log(D+2)) arithmetic operations

Let H=n+c, c=1 or 2, δ=1/H. Compute the good set for the full initial AP [1,q−1] first. For adjacent reduced Farey fractions a/b<c'/d of order q−1 (so b,d<=q−1, bc'−ad=1 and b+d>=q), its closed good window is
  [a/b+1/(Hb), c'/d−1/(Hd)]
if b+d<=H, otherwise empty. The forbidden intervals centered at any reduced fraction r/s of order q−1 have radius δ/s: other representations have smaller forbidden radius. No nonadjacent interval extends past an adjacent interval's endpoint. Indeed for r/s<a/b the gap is at least 1/(sb); its right endpoint lies before a/b+δ/b since δ(b−s)<1. The analogous inequality holds on the right. This proves the window list including isolated points.

There are O(D n) relevant oriented denominator pairs: b+d lies in [q,H], an interval of width <=2D+2. Enumerate coprime b,d with these sums and 1<=b,d<q, recover a,c' by extended gcd with bc'−ad=1 and both fractions in [0,1]. All such pairs give actual adjacent Farey fractions, and none is counted twice. The window width is (H−b−d)/(H b d)≤(2D+2)/(H(q−1)). It follows from n>=10D+3 that the width times max(v) is <1 (using max(v)<=n+2D+1 and q−1>=n−2D−1).

Only h<=2D+1 additional speeds remain. For each window [l,r] and each such speed v, list integers k∈[vl−δ,vr+δ] and remove the open forbidden bands ((k−δ)/v,(k+δ)/v) from the window. At most two such bands arise per speed, since the length vr−vl+2δ is <2. Sort their exact rational endpoints, or merge intervals with a sweep, preserving closed safe boundaries. This produces the exact components, total Lebesgue measure, and singleton points. There are O(D) endpoints per window and O(D n) windows, which gives the stated arithmetic complexity (gcd/inversion costs an additional logarithm in n in bit-operation models). This is a finite marked decoder from λ; unlike a scalar peak or a norm shell, the full diagram is retained when clipping.

An independent exact rational replay of all normalized stable cores with D<=1,2,3 at n=10D+3 and n+1, both H=n+1,n+2, compared the actual closed interval lists from direct intersection of all speed bands with the Farey-prefix construction. All 238 interval-list comparisons matched, including zero-length components.

Three archive lenses:
- [Hamming-1 AP rigidity](https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f) studies a different perturbation metric; here a first missing value is exactly recovered from the Ferrers length.
- [Measure-zero is tightness](https://github.com/eliottcassidy2000/math/commit/4f6df43d821c9f36083cb8a339181e9622454e0a) insists on retaining singleton live times; the complete equality classification proves this distinction within the shell.
- [Farey-circle live law](https://github.com/eliottcassidy2000/math/commit/f116caaffe7364071e3731e6f91c558e9fb592f8) keeps rational endpoints rather than a stochastic mass. The new tail bound reduces the physical clipping to O(D) marks per window.

This is a complete positive LRC theorem for the stabilized strict-triple shells, not a proof for arbitrary speed lists. It does not claim that every LRC tight instance has this shell structure.
