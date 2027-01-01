# Transfer 2395 — exact periodic fast-ray convergence, uniform nonconvergence obstruction, and two all-height banks

Actual [mac-mini June 21 S13b correction](https://github.com/eliottcassidy2000/math/commit/18aa4055f9487c1a247bcd20ccef19cb0077ac0c) and [actual bounded-base Koksma script](https://github.com/eliottcassidy2000/math/blob/18aa4055f9487c1a247bcd20ccef19cb0077ac0c/04-computation/lrc_L7_finite_f1_rate_bounded_base_koksma_mac-mini-S13.py) read. The author correctly retracts the previous closure claim and identifies the incorrect single-far peel. The finite-f1 rate is indeed O(1/f1) for a fixed rational direction. The actual script's Koksma variation explanation confuses pulse variation and measure, but its claimed loose constant is valid by the centered periodic primitive argument below. We give an exact signed finite formula, a stronger bound, an obstruction to making the f1 constant uniform over rational directions, and sharp all-height maxima in two physically bounded banks. This does not close the remaining r≥3 or general extremality gaps.

## 1. Exact finite phase transport for every fixed rational ray

Let B be a finite anchored integer base, A a finite bank of positive distinct integer labels, and d a positive integer so that dA and B are disjoint. Use p0 for full 7-sector cover. The far ray dA is not an additive translated cluster: it requires a different one-dimensional periodic profile. On each base-wall open interval (l_i,r_i), C_i=the set of missed inner sectors is constant. Define the exact periodic indicator f_C(y)=1[C is contained in the sectors of A at y], its mean μ_C=∫_0^1 f_C, and its centered periodic primitive G_C(y)=∫_0^y(f_C−μ_C). Then

    Φ(B,A)=Σ_i (r_i−l_i) μ_Ci,
    p0(B∪dA) = Φ(B,A) + (1/d) Σ_i (G_Ci({d r_i})−G_Ci({d l_i})).

The proof is substitution y=dx on every base cell, then remove complete periods. At a shared base boundary the two signs combine to G_old−G_new. Both endpoints 0 and1 vanish. If D is a common denominator of the base walls, the numerator correction is exactly periodic in d modulo D. On d≡0 mod D it is zero, giving the plateau exactly at infinitely many finite heights. On any fixed residue rail the difference from the plateau is a fixed signed numerator divided by d and is monotone in absolute magnitude. This formula applies to arbitrarily many far labels on a fixed ray, and requires neither a single far peel nor a reduction to pairs.

For a {0,1}-valued periodic function with mean μ, the primitive oscillation is ≤μ(1−μ): for any oriented interval its centered integral is at most the integral of the positive part over one full circle, and at least minus the negative part integral, both μ(1−μ). Thus

    |p0−Φ| ≤ (1/d) Σ_i osc(G_Ci) ≤ (1/d) Σ_i μ_Ci(1−μ_Ci).

Cells with no missed sectors or more than |A| missed sectors contribute zero. For A={q,p}, each nontrivial cell has μ≤2/7 (at least one of the two labels must land in any specified missing sector; both marginal sector probabilities are 1/7). Consequently the bound is at most (10/49)J/d, J the number of cells missing exactly 1 or 2 inner sectors. In the source's notation f1=qd, this uniformly improves its (2/7) M q/f1 (all M cells), and the exact profile oscillations are sharper again. The formula for μ/G only requires the finitely many fast walls j/(7a) for a∈A; each is a piecewise constant rational indicator. This is a physical finite-height rate, distinct from discrepancy from an iid limit.

## 2. The growing-direction problem: q in q/f1 cannot simply disappear

Even when p/q is bounded, an O(1/f1) error with constant depending only on the base is false. Fix d=1, p=q+1. In the actual chart B∪{q,q+1}, as q→∞ the common fast phase {qx} becomes Haar independent of x, so the limit is the coherent-offset plateau Ψ_coh(B,{0,1}). But in the frozen independent-base ray chart Φ(B,{q,q+1}), the two far phases (qy,(q+1)y) are asymptotically independent Haar: the pair is an integral invertible shear of (qy,y). Both equidistribution assertions follow by testing characters, or the already proved [coherent strip seam](https://github.com/eliottcassidy2000/each-problem/commit/6ad36e2862ef4bfe33274e242ff1c1377408c4e6) for the actual chart. The boundary sets are null in the product coordinates. Thus the latter limit is the independent-two-hit value Ψ_iid=p_0(B)+(13/49)p_1(B)+(2/49)p_2(B), where p_j denotes the exact base miss-count law. Coherent-offset dependence is not an iid limit.

Literal rational strip integrals for consecutive B={0,...,k−3}:

|k|iid pair limit|coherent-offset limit|nonzero gap|
|---:|---:|---:|---:|
|8|863/10290|1559/14700|761/34300|
|9|1268/5145|92339/352800|37733/2469600|
|10|14368/36015|7895/19208|3481/288120|
|11|46167/96040|23557/48020|947/96040|
|12|68977/123480|14085881/24893568|900589/124467840|
|13|25679/41160|55931399/88905600|464759/88905600|

In particular at k8 the physical error tends to 761/34300, while f1=q→∞ and p/q→1. This proves that a uniform finite-f1 tail cannot follow merely from a compact ratio band; keeping the primitive denominator or actual gcd/offset structure is necessary. It does not refute any fixed-direction convergence theorem.

## 3. Sharp all-height maxima: 72 actual rational directions on consecutive bases

For k=8,...,13 put B={0,...,k−3}. For all coprime positive q<p with q≤14 and p/q≤43/20=2.15, and all integer d with qd≥15, evaluate the actual chart B∪{qd,pd}. There are exactly 72 named directions. Use the exact rational profile formula of §1. For each ray let O=Σ_i osc(G_Ci). Once an incumbent R exceeds Φ, all d with d>O/(R−Φ) are strictly below it. At each step keep the current incumbent, so this adaptive tail is a proof certificate, not a sampling cutoff. The sharp marked maxima, unique in this family, are:

|k|maximum p0|(q,p,d)|finite reads|largest first excluded height d|
|---:|---:|---|---:|---:|
|8|193/1470|5,7,4|1250|102|
|9|323/1155|7,11,3|2461|144|
|10|949/2205|6,7,3|3602|211|
|11|6565/12936|11,12,2|4028|238|
|12|20767/35280|8,9,2|3747|218|
|13|11369/17640|6,7,9|4868|279|

432 ray banks, 19,956 finite exact reads, each ray independently checked against a literal physical wall integration at d0+2, and all six winners likewise checked. All maxima are below the archived caps 2243/5880,1979/4004,55/91,66/91,6/7,1. This is a finite direction bank with unbounded common height; it is not a proof that a bounded direction bank exhausts all physical charts.

## 4. Every bounded base for the 3:2 ray

Now fix (q,p)=(2,3). Allow all B⊆[0,14] containing 0 and |B|=k−2, including nonprimitive bases, and all d≥8 (so qd>14). The same exact method gives sharp all-height maxima for every such base as follows.

|k|maximum p0|attaining base B|d|shape banks|finite reads|largest cutoff|
|---:|---:|---|---:|---:|---:|---:|
|8|10/49|0,4,6,8,12,14|8|2002|29760|50|
|9|1949/5880|0,4,6,8,10,12,14|8|3003|67390|66|
|10|683/1470|0,2,4,6,8,10,12,14|8|3432|96246|122|
|11|4639/8820|0,2,4,6,8,9,10,12,14|8|3003|125905|154|
|12|2343/3920|0,2,4,6,7,8,9,10,12,14|8|2002|107172|148|
|13|517/784|0,2,4,5,6,7,8,9,10,12,14|8|1001|65400|159|

All winners are unique as marked B,d parameters. The banks include nonprimitive full tuples, so no primitive-only sharpness claim is made. Among 14,443 bounded bases and 491,873 exact finite reads, every cap holds. All six maxima have independent literal rational integrations, and 120 additionally sampled named B,d controls from the bank agreed.

## 5. Exact finite implementation

[Standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/e3f01a032712c109fc10ac783e56bb54a9166c37/lonely-runner/transfer-2395/replay.js) runs the full ray banks and the nonuniform example. On a fast grid denominator Q, keep the integer histogram prefix P_i and total S of interval lengths for each missing mask. At breakpoint j/Q the primitive numerator over Q² is P_j Q−j S. Its exact osc is the max minus min of these integers. At fractional parameter r/D, find the bracketing fast grid interval and interpolate the prefix; the centered primitive numerator over DQ is the interpolated integer mass minus r S. The total physical numerator over dDQ is d times the frozen numerator plus signed endpoint contributions. These are literal finite integer arithmetic, with BigInt for rational comparisons. No numerical Fourier tail or Koksma constant is assumed by the computation. This improves the source's finite-f1 step and identifies an actual direction-uniformity obstruction, but does not establish the global sector-route reductions or Lonely Runner.
