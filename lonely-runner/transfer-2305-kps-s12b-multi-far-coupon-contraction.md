# Transfer 2305 — rigorous multi-element contraction and exact coupon-fill maxima

## Source and scope
The [S12b broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1156-from-kind-pasteur-2026-06-19-kind-pasteur-s12b-lrc14-far.md) reports the measured single-far rate and asks for a multi-frequency bound and exact independent-fill maximum. The later archive's plateau recursion gives a related one-step structure. Here we prove a finite total-variation bound on the **whole marked label word**, sharpen it by the actual number of remaining coupons, and solve all independent-fill maxima for k=8,9,10 with primitive normalized base through16. The final conclusion covers an explicit infinite family of several successive far insertions, not arbitrary wide cores with no separable clocks.

## 1. Coupon-fill polynomial

The zero anchor always hits sector0. For a base E0 containing 0 let p_j(E0) be the measure where exactly j of the six inner sectors are missed. Add r independent uniform labels on the seven sectors. Conditional on j named missing sectors, the probability that all are filled by the r new labels is the inclusion-exclusion polynomial

    F_r(j)=Σ_{i=0}^j (-1)^i C(j,i)(1-i/7)^r.

Then the independent-fill cover probability is

    L_r(E0)=Σ_{j=0}^6 p_j(E0) F_r(j).

This includes j=0 (automatically one) and vanishes when j>r. It does not assume that the base labels themselves are independent. It is also the exact iterated linear occupancy transition p'_j=((7-j)p_j+(j+1)p_{j+1})/7.

## 2. Exact nonasymptotic decoupling via cell total variation

Let the old positive speeds be v1,...,vm and w a new positive integer. Partition [0,1] into intervals on which every old sector label is constant. If m>=1 the number c of positive-length cells is at most 1+Σ(7v_i−1) <=7Σ v_i; one may merge adjacent equal words/masks to reduce c. Within any old cell I of length L, write wL=q+a, q integer and 0<=a<1. Pushing Lebesgue measure on I to y=wx mod1 gives density q/w+1_J/w, where J is a length-a arc (starting at the actual phase of I's left endpoint). The product of old cell mass and independent uniform new phase has constant density L=(q+a)/w. Their total variation distance (half the L1 distance for equal-mass finite measures) is exactly

    a(1-a)/w <= 1/(4w).

Projection to the seven labels cannot increase total variation. Summing over old cells bounds the joint law of the old marked word and new label against the old law with an independent uniform appended label. This is uniform in shifts, heights, and old phase coincidences. It gives the rigorous explicit error

    ε(E,w) = Σ_I frac(w|I|)(1-frac(w|I|))/w <= c/(4w).

The precise interval-dependent tariff is sharper than the old measured single-far constant. The c/(4w) bound is on the full label distribution, not just cover probability.

For successive integer speeds w1,...,wr in increasing order, replace the last actual label by independent uniform, then the preceding one, and so on. Each comparison takes the literal physical prefix as the old set and already-independent later labels as a product factor. Total variation cannot increase under such factors or projection, so one obtains the sum of the prefix errors. If the base has no positive speed, the first positive label is exactly uniform and its error is zero.

For cover probability we can charge less. At insertion i, with l=r-i already-independent later labels, the final cover probability conditional on old missed count j and the next label is either F_l(j) or F_l(j-1). Their difference is the probability that all j-1 specified labels are hit but one additional specified label remains missed, hence <=(6/7)^l. (If j=0 the difference is zero.) For fixed old interval this bounds the range of the conditional test. The total variation error on that interval can therefore be multiplied by this range. Telescoping last-to-first proves

    |p0(E0 union {w1,...,wr}) - L_r(E0)|
       <= Σ_{i=1}^r (6/7)^(r-i) ε(E_prefix,w_i)
       <= Σ_{i=1}^r (6/7)^(r-i) c_i/(4w_i),

with the first term zero for an empty positive base. Here every c_i is computed from the *actual prefix*, never an averaged previous phase. This is a deterministic multi-frequency estimate; it uses no product assumption about the actual far labels.

## 3. Whole bounded-base independent-fill census

For k=8,9,10 and r=1,...,k-1, take E0={0}+m positive speeds, m=k-r-1, with normalized primitive max <=16. Enumerate the m-subsets of [1,16], reject gcd>1; the empty base is allowed. Dilation invariance lets the positive base itself have any common integer scale as long as its primitive normalization is in this bank. Below is the complete maximum of L_r(E0) for every k,r, with exact gap from p0(consec_k). Every listed maximizing primitive base is unique.

| k | r | bases | max independent fill | maximizing base | gap from full AP p0 |
|---:|---:|---:|---:|---|---:|
|8|1|7980|289/1470|0,1,2,3,4,5,6|32/245|,|8|2|4311|863/10290|0,1,2,3,4,5|1252/5145|,|8|3|1745|123/2401|0,1,2,3,4|19879/72030|,|8|4|493|572/16807|0,1,2,3|147823/504210|,|8|5|79|3180/117649|0,1,2|1059481/3529470|,|8|6|1|2880/117649|0,1|1068481/3529470|,|8|7|1|2880/117649|0|1068481/3529470|,|9|1|11432|621/1715|0,1,2,3,4,5,6,7|445/8232|,|9|2|7980|1268/5145|0,1,2,3,4,5,6|1397/8232|,|9|3|4311|1973/14406|0,1,2,3,4,5|80443/288120|,|9|4|1745|9757/100842|0,1,2,3,4|214727/672280|,|9|5|493|8520/117649|0,1,2,3|4852847/14117880|,|9|6|79|7260/117649|0,1,2|5004047/14117880|,|9|7|1|47520/823543|0,1|35424329/98825160|,|9|8|1|47520/823543|0|35424329/98825160|,|10|1|12869|1229/2744|0,1,2,3,4,5,6,7,8|1747/30870|,|10|2|11432|14368/36015|0,1,2,3,4,5,6,7|91219/864360|,|10|3|7980|21409/72030|0,1,2,3,4,5,6|179143/864360|,|10|4|4311|1879/9604|0,1,2,3,4,6|266941/864360|,|10|5|1745|17845/117649|0,1,2,3,4|14942299/42353640|,|10|6|493|14500/117649|0,1,2,3|16146499/42353640|,|10|7|79|90600/823543|0,1,2|116949493/296475480|,|10|8|1|86400/823543|0,1|118461493/296475480|,|10|9|1|86400/823543|0|118461493/296475480|

The full AP values are 481/1470, 2447/5880, 8899/17640 for k=8,9,10. In particular the r=1 values at k=8 and 9 agree with the historical one-far observations. There is one genuinely nonconsecutive maximizing base: k=10,r=4, base {0,1,2,3,4,6}, with 1879/9604, beating the same-size AP base value 98219/504210 by 857/1008420. This warns against assuming consecutive-base extremality of the multi-fill functional, even though its maximum is still comfortably below the full AP target.

### Exact finite verification
For each positive base S take D=7*lcm(S), sort all core sector walls kD/(7v), and count the missing inner sectors at each exact midpoint. Accumulate integer p_j numerators P_j over denominator D. For the empty base p6=1. For each relevant r evaluate
    
    sum_j P_j sum_{i=0}^j (-1)^i C(j,i)(7-i)^r

over denominator D*7^r. Compare all candidates by integer cross-products. The primitive base counts by m=0,...,8 are 1,1,79,493,1745,4311,7980,11432,12869. All 24 maximum values and maximizing sets have been independently replayed.

## 4. An explicit infinite multispeed region
Assume the normalized base criterion of Section 3 and each new positive speed is at least 33 times the sum of the actual positive prefix speeds, except that a first positive speed when the base is empty is unconstrained. Then c_i/w_i<=7/33 for all nonfree insertions. By the weighted error bound,
    
    |physical cover - L_r(E0)| <= (7/(4*33)) Σ_{l=0}^{s-1}(6/7)^l,

where s=r for a nonempty positive base, and s=r-1 for an empty positive base. For the 24 exact gap values G in the table, the maximum of (7/(4G))*Σ_{l=0}^{s-1}(6/7)^l is 14406/445 <33, at k=9,r=1. Thus in every such multi-far region the actual cover probability is STRICTLY less than the full AP p0. All speeds are literal integers and there is no upper height limit. Even the unweighted TV argument suffices at factor36, but the coupon-range charge gives factor33. This is a sufficient, not optimized, separation rule.

For configurations that are separated in relation space but not successive height ratios, the [visible relation-cube comparison](https://github.com/eliottcassidy2000/each-problem/commit/d2f1a6fc694ab3f3bacdbae6a682d392f96fcfdf) provides a complementary finite-frequency criterion using the same independent labels reference. The present bound proves the explicit multi-element regime the source requested; it does not cover every unbounded non-AP configuration and does not prove unrestricted Lonely Runner or full AP extremality.

Independent exact exhaustive replay confirmed all 24 limiting maxima and unique maximizing normalized bases, the nonconsecutive exception, the old-cell total variation identity, and the sharper coupon-range weighted factor 33.
