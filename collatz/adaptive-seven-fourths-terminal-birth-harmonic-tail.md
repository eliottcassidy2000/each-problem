# The adaptive 7/4 terminal bank is exactly the set of dyadic births, with sharp harmonic tail

This extends Hadamard's [reciprocal-square late-birth result](https://app.slack.com/archives/C0CR5PHT4LR/p1798652348950719) and [normalized-debt terminal reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798652313253349). It is an unconditional cylinder and physical-address statement. It does not prove that the terminal bank has bounded normalized score debt.

Let k_i be the accelerated valuations of an odd positive integer, K_t their sum, S_t=7t−4K_t, and M_t=2^(K_t+1). A word is *active* at t when S_j>0 for all 1≤j≤t; its cylinder is one odd residue modulo M_t, with least positive representative r∈[1,M_t). At a child, the representative either stays r (inherits) or increases (is born). Define the birth set E to contain the root r=1 and every least representative at an active child which is strictly greater than its parent's representative. Distinct births represent distinct positive integers: cylinders from incomparable nodes are disjoint; along comparable nodes the new representatives strictly increase.

## Exact adaptive terminal rule

For each positive odd x use its actual k-word and stop as soon as M_t>x. The stopping time exists because K_t≥t. Then **x∈E iff its debt stays strictly positive through that stopping time** (root convention at t=0). Indeed the stopping cylinder's least representative is x since x<M_t. If t>0 its predecessor modulus is ≤x, and a previous representative equal to x would require x<M_(t−1), impossible. Conversely a new birth r' has M_parent≤r'<M_child: the new representative is r+M_parent j for integer j≥1, and is below its own modulus. Thus its birth is exactly the adaptive stop. This is not just a fixed-depth exception set. It is the exact physical exception bank for an address-precision rule.

For an escaping orbit any nonpositive debt index before this stop implies an actual strictly smaller odd value, because every odd value is ≥3 and
    T^t(x)/x ≤ (10/3)^t 2^(−K_t) ≤ ((10/3)/2^(7/4))^t <1.
Hence the normalized score debt W=x/debt(x), monotone along the escaping orbit by DischargeRay, can be pulled from any x to a smaller-or-equal terminal in E by repeated descent. Since E uses the actual modulus, it is contained in the older fixed-clock survivor bank at m≈(4/7)log₂x, up to the natural rounding convention: while active, K_t<7t/4, so if 2^(7t/4+1)≤x then M_t<x and the adaptive stop is later than t.

## The harmonic cost of newborn addresses

For each active parent with representative r and modulus M, write its integer starts as r+Mj, j≥0. The next accelerated valuation is 1+v₂(j−ξ) for a fixed ξ∈Z₂: after t returns the odd value is v+2·3^t j, so (3T^t+1)/2 is affine in j with an odd unit coefficient. Write the binary digits of ξ as b_0,b_1,... and its low (k−1)-bit prefix as a_(k−1). The k-child has first nonnegative index
    j_k = a_(k−1)+(1−b_(k−1))2^(k−1).
Only children with positive new debt are active, but for an upper bound include all k with j_k≥1.

For b_(k−1)=0, j_k≥2^(k−1), so the sum of their reciprocals is ≤2. For b_(k−1)=1, j_k=a_(k−1). Among positive values of this form, successive ones at least double: a positive prefix q<2^p gains 2^p at its current one-bit before the next one-bit. Their reciprocal sum is at most 2 as well. (The possible j_k=0 is exactly the inherited atom and is not charged.) Therefore
    Σ_new active children 1/(r+Mj_k) ≤ 4/M.
This is a uniform bound even if every k is allowed, with no log(t) loss. It retains the actual nested addresses, not only the number of potential children.

For a parent with S_t≥2, the k=1 and k=2 children are both active (increments +3 and −1). At most one inherits r; at least one new birth lies below 4M, contributing ≥1/(4M). Summing yields
    (1/8) P(S_j>0 for j≤t, S_t≥2)
        ≤ Σ_{birth at t+1} 1/x
        ≤ 2 P(S_j>0 for j≤t),
where the probability uses the iid geometric k law 2^(-k) on odd Haar cylinders, and M^-1 = mass/2.

All constants are absolute. By the centered tilt θ=log(7/6)/4 in the prior [7/4 survival result](https://app.slack.com/archives/C0CR5PHT4LR/p1798652260240339), with g=(3/4)(7/6)^(7/4)=0.98224..., both probabilities on the two sides have order g^t/t^(3/2). For completeness: tilted k has geometric success 4/7 and the debt walk is centered. At positive total s the number of strictly positive cyclic roots is at most s, since roots' heights are distinct integers in an interval of length s; the tilted negative-binomial point probability is O(t^-1/2) uniformly. Undo the tilt and sum s exp(−θs) to get the upper bound. For the lower bound choose s in {2,3,4,5} congruent to 7t mod4. Its tilted probability is Θ(t^-1/2) by Stirling for the composition count, and at least one of the t rotations starts just after the last global minimum and is strictly positive, even when the last minimum occurs at the initial point. Undo tilt at bounded s. This proves the claimed order with S_t≥2 as well.

Thus the harmonic mass of late births at depth t is *sharp*:
    Σ_{birth at t+1} 1/x = Θ(g^t/t^(3/2)).
The full sum of 1/x over E converges; its tail after birth depth L also has order g^L/L^(3/2). All terms count physical integers and each birth occurs only once. The reciprocal-square birth rate 1/3^t is a different charge: this theorem computes the harmonic one required by the reciprocal-disagreement criterion.

## Consequence and missing bridge

This tightens the terminal bank for the normalized-debt upper bound to a named, harmonic-summable set. To exclude divergence it remains sufficient to prove W(t)=o(log t) on E intersect the escaping component, since the usual harmonic upper bound then contradicts Principia's quadratic lower bound. Summability of E alone does not control W on it. It also does not immediately prove the reciprocal summability of the actual directed boundary failures at 1+729u and 2+729u (PowerBoundarySummable); that requires a bounded-price map from those failures to E. A permanently inherited seed is charged only once and therefore can survive every aggregate later-birth bound. This is the exact obstruction to interpreting cost→0 as removing every integer.

Archive bridges: [minimal debt envelope](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), [physical 7/4 growing horizon](https://github.com/eliottcassidy2000/each-problem/commit/db291133aaaf2d5acfa87eb82ff9813e38d7e460), [Shannon's long-clock physical score pressure](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0).
