# Finite-height signed runner clocks: charge transitions, not time bins

This refines the peer height obstruction at B of order Q²/n³ (Parmenides message [1798774991.409959](https://app.slack.com/archives/C0CR5PHT4LR/p1798774991409959), and Ramanujan's robust-clock bound), using the actual [single-clock and Poisson proof](https://github.com/eliottcassidy2000/each-problem/commit/18437a8adce2dbfd51eb8243b81160590680076c). It is independent of the claimed higher-height Poisson conclusion; only the one-clock marginal and exact small-grid census are needed.

Write m=n−1, d=1/n, p_n=(2/n)^(n−2), Q_*=p_n^(−1/2). Take speed height B with B/(nQ)→∞ and B n³/Q²→β∈[0,∞). Let Q~cQ_* (absolute window). Let U be the event that some reduced time of denominator at most Q succeeds, modulo reflection. Then

  limsup Pr(U) ≤ min(1, c² β),

improving the earlier bin-representative constant e·c²β. In fact an explicit sharper Farey-gap integral holds:

  limsup Pr(U) ≤ min(1, (3c²/π²) ∫∫_T [1−exp(−2β/(xy))] dx dy),

  T = {(x,y)∈(0,1]²:x+y>1}.

As β→0 the integral bound is c²β(1+o(1)); for β positive it lies strictly below the linear bound. At any sufficiently small fixed β this rules out the full infinite-height Poisson union probability 1−exp(−3c²/(2π²)). No independence of clocks is assumed.

## 1. A transition upper bound needs only one-clock marginals

Ignore denominators ≤Q₀=ceil(exp((log n)²)), whose union probability tends to zero by the exact small-grid census and gap counting (see source §5). List the remaining clocks in order 0<t₁<⋯<t_M<1/2. Write A_i(d) for success of that clock at clearance d. The maximum signed pair clearance is 2B-Lipschitz in time: each signed relative speed has magnitude≤2B, each circular norm is 1-Lipschitz, and min/max preserve the common bound.

If A_i(d+2B(t_i−t_(i−1))) holds, then A_(i−1)(d) holds. Consequently

  Pr(∪ A_i(d)) ≤ Pr(A₁(d)) +
      Σ_(i≥2) [Pr(A_i(d))−Pr(A_i(d+2BΔ_i))],  Δ_i=t_i−t_(i−1).

This is just charging the first success in each run of successful adjacent clocks. No conditional distribution or second moment is used.

Uniformly over q>Q₀ under B/(nQ)→∞, the one-clock marginal at clearance d+u/n³, for bounded u≥0, is

  Pr_B(A_i(d+u/n³)) = (1+o(1))p_n exp(−u).

Indeed the unsigned Haar gap probability is (1−m(d+u/n³))^(m−1)=(1+o(1))n^(−(m−1))exp(−u); sign uniqueness on the typical reflected interlaced polygon gives multiplier 2^(m−1), uniformly for bounded u. Quantizing to q-grid moves phases by at most 1/q, negligible at scale n^(-3), and the relative residue likelihood factor (1±q/B)^m is 1+o(1). The same marginals with u=0 apply to every large clock.

Put u_i=2Bn³Δ_i. For u_i≤K fixed, the bracket above is ≤p_n(1−exp(−u_i)+o(1)) uniformly. For u_i>K it is ≤p_n(1+o(1))≤p_n(1−exp(−u_i)+exp(−K)+o(1)). Thus overall the sum is bounded by

  p_n Σ_(i≥2) (1−exp(−u_i)) + o(1) + O(exp(−K))

at the absolute window; take K→∞ after n. Since 1−exp(−u)≤u, the sum is at most 2Bn³ p_n ΣΔ_i ≤Bn³p_n→β c². This proves the linear bound directly, with no auxiliary random time-bin representatives and no logarithmic cluster truncation.

## 2. The marked Farey neighbor phases improve the bound

Reinsert the deleted low-denominator clocks only for computing the gap bank. At most O(Q₀²) transitions are altered, so their contribution to the bounded summand 1−exp(−u) times p_n is o(1). Consecutive fractions in the full Farey sequence of order Q have gap exactly 1/(q q') and denominators q,q'≤Q, q+q'>Q, gcd(q,q')=1. Each such ordered coprime denominator pair appears once across [0,1]. Reflection reverses denominator pairs and the summand is symmetric, so on [0,1/2] the sum is half that over the full bank (boundary contributions are negligible).

For any bounded Riemann-integrable symmetric function F on T, primitive-pair equidistribution gives

  Q^(−2) Σ_{1≤q,q'≤Q, q+q'>Q, gcd(q,q')=1} F(q/Q,q'/Q)
      → (6/π²) ∫∫_T F(x,y) dx dy.

This follows by Möbius inclusion-exclusion and Riemann sums, truncating the absolutely convergent Σ d^(−2). Here F=1−exp(−2β/(xy)), with potential singular axis endpoints of measure zero. When β_n=Bn³/Q²→β>0 the corresponding F_n converge uniformly away from axis collars and are bounded by 1, so the same limit applies (β=0 already handled by the linear bound). As Q² p_n→c², half the primitive pair integral gives the claimed coefficient 3c²/π².

For β→0, divide by 2β and use domination by 1/(xy), which is integrable on T with integral

  ∫_0^1 [−log(1−x)]/x dx = Σ_{j≥1}1/j² = π²/6.

Hence the small-β coefficient is exactly c² in this upper bound. This is a *bound*, not a claim that transition counts themselves are asymptotically disjoint.

## 3. Rare relative window

At Q~c sqrt(P_n)Q_* the same argument for the large-clock bank gives

  limsup Pr(large bank succeeds)/P_n
       ≤ min(c²β, (3c²/π²) ∫∫_T [1−exp(−2β/(xy))] dx dy).

All uniform o(p_n) marginal errors summed over O(Q²) clocks become o(P_n); the Q₀-small nonbaseline clocks are o(P_n), and the two baseline modulus events combine to P_n(1+o(1)) by the census. Adding the large bank therefore gives an upper bound on Pr(U)/P_n of one plus the displayed right-hand side. Primitive conditioning and sampling distinct speeds cost O(2^(−m))+O(m²/B)=o(P_n), since Q is superexponential and B≫nQ. This includes the little-o height regime β=0, where the extra contribution vanishes relative to P_n.

## Structural distinction

The exact gap 1/(q q') of two *adjacent* Farey clocks is the missing mark. Charging every time separately loses near-time clustering; binning pays for a representative chosen arbitrarily; charging actual transitions instead uses a telescoping partition of the physical time interval and exposes the Farey denominator triangle. Analogues: [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No pointwise runner or unrestricted finite-height Poisson theorem follows from this bound.
