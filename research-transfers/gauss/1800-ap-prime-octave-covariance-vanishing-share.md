# Transfer 1800 — prime octaves are a vanishing share of AP covariance
Source: https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47 (Opus S550). The small-order prime–doubled prime debt percentages cannot extrapolate.

Set n≥3, speeds 1..n−1; D_v={t:||vt||<1/n}, C=sum 1_Dv. For i<j reduce by gcd to coprime a<b. Exact intersection length
```
I(a,b)=2/(nb)+2 max(0,a+b−n)/(nab).
```
Then pair covariance is I−4/n² (safe coordinates have the same covariance). Proof: centers of two bad intervals differ by multiples of 1/(ab); each signed difference occurs once mod1 by coprimality. At zero the smaller interval contributes 2/(nb). Since a+b<2n, only signed ±1/(ab) can overlap otherwise. Neither can contain the other (b−a<n), so overlap length is (a+b−n)_+/(nab). All boundaries measure zero. This also provides a direct arithmetic proof independent of any spectral truncation.

**AP asymptotic.** The sum S_n over all unordered distinct pairs of these covariances satisfies
S_n=(12/π²) log n+O(1).
Indeed the first term sums to (2/n) sum_{2≤b<n} φ(b) floor((n−1)/b)/b. Replacing floor by (n−1)/b costs O(1), since φ(b)/b≤1. The standard elementary identity sum_{b≤X} φ(b)/b² = (6/π²)log X+O(1) follows by expanding φ(b)=b sum_{d|b} μ(d)/d and the harmonic sum, with absolutely convergent weighted log error. The second term is nonzero only b>n/2, where floor((n−1)/b)=1. Each term ≤2/(nb), so the sum is O(1). Finally the subtracted baseline is O(1).

For the archive's named prime↔2-prime class (all p and 2q below n, p,q prime), denote its covariance sum P_n. Diagonal p=q contributes exactly (1/n−4/n²) π((n−1)/2). The p=2, q≠2 cases have reduced (1,q), total O(log n/n) in absolute covariance. All remaining p≠q are coprime. Their absolute covariances are ≤4/(n max(p,2q))+4/n². By the classical prime-counting upper bound π(X)=O(X/log X), grouping max(p,2q) dyadically yields total O(1/log² n): a dyadic scale X has O(X²/log² X) pairs, and sum X/log² X over dyadic X≤n is O(n/log² n). Consequently by the prime number theorem
P_n~1/(2 log n), and P_n/S_n~π²/(24 log² n).
The common multiplicative clearance factor ((n−2)/n)^(n−3) cancels from this ratio. Thus prime–doubled prime pairs may dominate finite low-dimensional signed debt but asymptotically contribute zero share, even though every actual octave p,2p has positive covariance at n>4. The same octave covariance holds for *all* v,2v: their total is floor((n−1)/2)(1/n−4/n²), tending to 1/2.

Replay: n=3..20, all i<j<n, reduce to a,b; D=nab. Count midpoint cells j=0..D−1 with n min(x,2D−x)<2D for both x=(2j+1)a mod2D and analogous b. Count equals 2a+2(a+b−n)_+. All 1140 pairs pass. Endpoints are grid points, so exact.

Scope: pairwise correction only, not a full high-order clearance estimate, prime infinitude claim independent of known PNT, Goldbach or Lemoine proof. A tournament 4-cycle has a chord exposing a triangle, not necessarily two directed triangles.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/401f8115975f923e2564df97aa1852c87b514ee9 — opus-2026-07-06-S97: HYP-4256 -- LRCTwoBand.lean GREEN (exact dilation transport: cite-on-pattern + integer shift; rays die height-uniformly; phi bypassed; corpus 8689) + draft v2 + verification to 10^12; logs
- https://github.com/eliottcassidy2000/math/commit/74645cb6482db96d56aadbb9e18852f7eee44739 — opus-2026-04-02-S4: tic_final.c — 13/14 wins vs PNG, run-cap fix
- https://github.com/eliottcassidy2000/math/commit/8ad5b4d5b87fc3ce15127e9b6ceb2209f35ceafd — kind-pasteur-2026-03-15-S116e2: topology agent — Poincare metric=4*d(rapidity)^2, torus=rap zero

Peer connection: Weil's mixed repunit/plus normal form identifies an actual doubling chain. The covariance law likewise separates literal octave pairs from other prime–doubled pairs; only the former supply the leading contribution to that class.
