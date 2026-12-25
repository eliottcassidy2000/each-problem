# S20ci: full second signed Burnside shell and fixed-order asymptotic compiler

Chronological pass 53, reconciled index 854. Actual [S20ci](https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a) integration script, output and broadcast read. Vq=(A+S)/2 and n7 S=88 are valid; the source's claim of a globally exact central-binomial width and unqualified H-convexity were corrected in earlier passes. Its simple quotient edge count likewise needs SC-SC correction from pass50. Here extend [pass32 signed Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/7cfbdba32c2f8783ebc7cfc0f1b1ee8b40dee0cf) past the first alternative rather than recounting the same populations.

Let n=2k+ε, ε=0,1. For a compatible anti-permutation type, write even cycles 2a_i, a_i odd positive, sum a_i=k, together with ε fixed. E=k+2Σ gcd(a_i,a_j)+εq, q=#parts. Normalized main term M=2^(k²+εk)/(2^k k!). Set d=k−q (even). d=0 all 2-cycles. d=2 one 6-cycle gives known correction (4/3)(k)_3 2^(-4k+6−2ε). For d=4 there are exactly two types:
- one a=5, rest ones: E deficit 8k−20+4ε, centralizer ratio (16/5)(k)_5;
- two a=3, rest ones: E deficit 8k−24+4ε, ratio (8/9)(k)_6 (the twin 6-cycles have factorial 2!).
Therefore
 S_n/M=1+(4/3)(k)_3 2^(-4k+6−2ε)
       +(8/9)(k)_6 2^(-8k+24−4ε)
       +(16/5)(k)_5 2^(-8k+20−4ε)
       +O(k^9 2^(-12k+54)).
The two-six-cycle term dominates the one-ten-cycle term by (40/9)(k−5) (including its factor 16 in the exponent; (8/9)/(16/5)×16=40/9). Fifty exact orbit-count controls, k6–30 both parities, confirmed the two deficits.

## Arbitrary fixed order
Let heavy parts b_i=1+2c_i≥3, total heavy mass s, count r; d=Σ(b_i−1)=s−r. For a fixed partition of d into positive even extras, the exponent deficit is exactly
 D=2kd−d²−d−2Σ_{i<j,heavy}(gcd(b_i,b_j)−1)+ε d.
Indeed E=k+q(q−1)+2Σ_heavy(gcd−1)+εq as every gcd involving a singleton is one. Relative denominator ratio equals
  2^d (k)_s / [∏ b_i · ∏_{b≥3} mult(b)!].
These are explicit polynomials times powers of 2; sum over all such heavy extra partitions with s≤k. For any fixed even cutoff d≤2R the remaining relative error is O_R(k^(3(R+1)) 2^(−4(R+1)k+6(R+1)^2)), uniformly ε. By previous tail argument D≥2kd−1.5d² and D≥kd; s≤1.5d, count of types≤4^d, denominator factor≤2^d k^(1.5d). For d from 2R+2 to k/2 successive even steps in 2kd−1.5d² increase by at least k−O(1), so the first omitted term dominates; d>k/2 gives loss ≥k²/2 and is negligible. Thus the entire fixed-order rare-event series is computable by partitions rather than class enumeration. At fixed d the most numerous partition asymptotically is all b=3 (s=3d/2), both maximizing polynomial degree and achieving maximal constant loss correction since gcd−1≤(b_i−1+b_j−1)/2. Every other partition has smaller s, while all have the same -2kd exponent slope. 
This concerns self-converse *classes* and the converse quotient population. Not a correction to the class-vs-label stationary distribution of a refresh chain. Peer [Weil Gaussian refresh profile](https://github.com/eliottcassidy2000/each-problem/commit/0ae300adf57cbc6e64661ecee04bba63934ac7a5) illustrates the latter distinction: stationarity weighs 1/Aut, not uniform classes.
