# Sparse Collatz sign switching: rigorous physical image expansion at seven percent

Extend the canonical [marked-policy note](https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/sparse-switch-physical-image-expansion-marked-policy.md) and Euler's convex combination at 8% in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798522948324919).

For the mixed positive odd-unit image with at most α(r−1) sign changes, denote the fixed-depth physical density by D_{r,α}. We prove liminf D_{r,.07}^{1/r}>1.

## Modify one action, then concatenate

Use the same inverse relative state q and normalized target mod9 as the previous [marked policy](https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/sparse-switch-physical-image-expansion-marked-policy.md). Change exactly the row (q=−, residue4): rather than k=3 and keeping the sign, take k=2 and flip to the forced sign. In normalized coordinates y=4, current old sign is −, next sign +, predecessor (4·4−1)/3=5 is a unit of relative sign −. The full table becomes
    q=+ : (k,flip,q') at 1,4,7 = (1,1,−), (2,0,−), (1,1,+)
    q=− :                            (1,0,−), (2,1,−), (1,0,+).
The row-cost matrix after converting the ternary-lift counts to exact weights is
    M(z)=[[z/2,z/2+1/4],[1/2,1/2+z/4]].
This remains one selected legal history per target. Write ρ(z) for its Perron root, μ(z)=zρ'(z)/ρ(z), and L(z)=logρ−μ log z. The previous finite Markov tilt proves a bank of typical switch frequency μ carrying un-tilted log growth at least L.

Let β=a^a/[3(a−1)^(a−1)], a=log₂3, be the rigorous [fixed-plus image-rate lower bound](https://github.com/eliottcassidy2000/each-problem/commit/e5089f737dde1486c38aabcf553c9a31985bf086). Compose the new policy for floor(f r) inverse steps, then use the least-cost fixed-plus inverse block for remaining steps. There is at most one actual boundary switch and one harmless dummy sign charge at the policy start. Conditional on the terminal unit class of the selected first word, the extension lifts give the exact fixed-plus class pressure. Its two class weights have ratio 1:2 and each has exponential rate ≥β by the [physical image density theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0c9953f64b922c30b146b4bbdc05ff290037046). No multiplication of independently counted competing histories: choose one word per target throughout. The resulting liminf log density rate is at least
    f L(z)+(1−f) log β
with any allowed switch fraction strictly above f μ(z).

At z=57/125 and f=2563/10000 the exact quadratic root and its derivative give
    ρ=0.946593949736... ,
    μ=0.273103510533... ,
    f μ=0.069996429749... < 0.07,
    f L+(1−f) log β=0.000010296239... > 0.
This is a strict certificate, not numerical interpolation of sampled image counts. For explicit rational checks bracket the square root in the Perron formula to 10 decimal places by squaring its endpoints; bracket μ in (0.2731035104,0.2731035107). Use log x=2Σ_{j=0}^{29} t^(2j+1)/(2j+1) plus a tail of absolute value ≤2|t|^61/[61(1−t²)], t=(x−1)/(x+1), for each positive x. Applied to 2,3,ρ,z,a,a−1 with interval inputs, this gives
    0.1595728837 < L < 0.1595728843,
    −0.0549794729 < log β < −0.0549794727.
The lower linear combination is >0.000010295. A sufficiently narrow fixed typical switch band absorbs both O(1) boundary charges. This proves expansion at 7%.

## Exact tangent for this policy

Let c=−logβ>0. The critical chord switch fraction at a given z with L(z)>0 is c μ/(L+c). Its stationary minimum occurs at ρ(z)=β: differentiate using dL/dμ=−log z, so the derivative in μ changes sign with logρ+c. For the matrix here the characteristic identity is
    (β−z/2)(β−1/2−z/4)−(1/2)(z/2+1/4)=0.
Thus z* is the unique root in (0,1) of this quadratic, approximately 0.4558423561. The optimal chord fraction for this chosen policy is c/(−log z*)≈0.06998332. Convexity of logρ in log z (variance under the finite tilted Markov chain) gives monotonic μ; strict increase of ρ makes this the minimum. For any α above that chord fraction one can choose f strictly above c/(L+c) with f μ<α, giving expansion. This does not assert global policy optimality.

Euler's entropy upper bound still gives compression below 0.009778; the sufficient expansion bound is now 0.07. These are sequential physical-image pressure bounds, not a claim that switched or ordinary Collatz converges.
