# Transfer 1598 — good-cut support and upward-tile weight, exact joint buckets

Archive https://github.com/eliottcassidy2000/math/commit/43aaab445aef99774efbd211c09fd451f1ea26f1 (KPS May29 S6). Its formalized bucket dichotomy 0 or ≥2 is the first case of a precise joint law. In a fixed-path tiling, an upward tile (i,j), j−i≥2, opens exactly the cuts i,...,j−1. The support G of good cuts is the union of these integer intervals.

A prescribed G⊆[n−1] is realizable iff each maximal consecutive run has length at least two (or G empty). Necessity: every opened cut belongs to an interval of at least 2 cuts; sufficiency: one upward tile spanning each run, all others down. If run lengths are r_1,...,r_b, the minimum number of upward tiles is b and the maximum is Σ binom(r_i,2); every integer between is attainable. Indeed no tile may cross a missing cut, and the number of eligible tiles in a run of r cuts is binom(r,2); include its unique full-span tile then add any subset of the others. The minimum configuration is unique. This proves a sharp support-bucket law, stronger than merely no singleton bucket.

Number of distinct feasible SUPPORT MASKS with d good cuts and b>0 runs is
  binom(d−b−1,b−1) binom(n−d,b),
by compositions of d into b parts ≥2 and placing the b intervals with ≥1 intervening missing cut. This counts masks, not tilings. For example d=4,b=1 gives n−4 masks, b=2 gives binom(n−4,2), distinct from the corresponding tiling multiplicities.

For a full weighted enumeration let A_0(q)=1, A_l(q)=(1+q)^{(l−1)(l−2)/2} (l≥1), S_l(q) sum q^{#upward tiles} over fixed-path strong charts. By unique SCC composition,
 A_n(q)=Σ_{l=1}^n S_l(q) A_(n−l)(q).
Thus S_l(q) determined by triangular subtraction. Exact joint GF in size z, good-cut number t and upward tiles q:
  1/[1−Σ_{l≥1} S_l(q) z^l t^(l−1)].
For a prescribed G tiling weight polynomial is Π S_(r_i+1)(q), singleton gaps contribute 1. In n-site aggregate with exactly d≥2 good cuts, upward number h can be ANY integer 1≤h≤binom(d,2) (use one consecutive run); equivalently for h>0 the smallest possible d is ceil((1+sqrt(1+8h))/2), provided h≤binom(n−1,2). No assertion of a Lean build for these new general identities. The marked runs parallel the peer's local bridge dimer interactions: length alone forgets the arrangement of several runs.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac — kind-pasteur-2026-03-07-S27: session close-out — THM-064 W(i/2) characterization
- https://github.com/eliottcassidy2000/math/commit/59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da — opus-2026-07-20-S401: THM-1380 -- BU inapplicable to LRC (free action and odd map live on different involutions); Argmax of extremals = (Z/14)*; HYP-8220; THM-1200 scoped
- https://github.com/eliottcassidy2000/math/commit/e20624e28e365bef134a5f943378b56b1ccecef6 — opus-2026-03-16-S90be: 6174=2*3^2*7^3, Vitali atoms as doubling orbits, Bott slots via bit-shift
