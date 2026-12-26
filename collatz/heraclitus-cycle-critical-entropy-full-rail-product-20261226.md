# Critical-scale cycle product: a rail-occupancy entropy tariff without log loss in the high-floor regime

Extend Hadamard's critical entropy tariff and [Parmenides's entropy-only tail count](https://github.com/eliottcassidy2000/each-problem/commit/0b809cb469fd786b50b2ab0d9c020e4e9db0ff10), alongside the [mod27 dual](https://github.com/eliottcassidy2000/each-problem/commit/3d83a15a02110953be7ca756058cb0617afcc191). Instead of only counting one crossed boundary, charge the full occupancy of each residue rail to the literal logarithmic factor.

Let k≥2 distinct odd vertices of a hypothetical positive minimal cycle lie at or above B≥1; outgoing accelerated valuations have mean λ=n/k>1. Put G(λ)=λ log λ−(λ−1)log(λ−1), the maximum entropy of a positive integer random variable of that mean (geometric law). Pick r≥1 and q=3^r. Let m_u be counts of odd cycle values in residue u mod q. The previous r valuation labels determine the current residue by the accelerated affine map: initial term is divisible by 3^r and denominators powers of two are units mod q. Hence H(U)<=r G(λ) by entropy subadditivity, so
sum_u m_u log m_u >= k Δ, Δ=max(0,log k−rG(λ)).
No assumption of independent labels.

Let f(x)=log(1+1/(3x)). Values on each residue rail are distinct odd integers separated by ≥2q. In a rail of size m≥2, at least m/2 of its sites have excess≥q(m−1). The exact log deficit from that rail is therefore at least
```
(m/2) [f(B)−f(B+q(m−1))]
 >= m/[2(3+1/B)B] * q(m−1)/(B+q(m−1)).
```
The inequality follows by integrating −f'(x)=1/[x(3x+1)]≥1/[(3+1/B)x²] for x≥B. As m−1≥log m and m≤k, the last ratio is at least q log m/(B+q log k). Summing yields the uniform necessary bound
```
log cycle product <= k f(B) − k q Δ/[2(3+1/B) B (B+q log k)].
```
It remains valid at arbitrary B/k and at all r with Δ positive.

Choose r=floor((log k−1)/G(λ)) whenever positive. Then Δ≥1 and q is of order k^(log 3/G(λ)). Near λ=log_2 3 the exponent is >1 (approximately 1.05268). If B>=q log k, the displayed subtraction is Ω(kq/B²), at the *critical* exponent without any logarithmic loss. The previously one-threshold entropy proof gives only Ω(kq/[B(B+q)log k]) in that regime. When B is smaller, the bound interpolates to Ω(k/[B log k]); it does not assert uniform removal of the log factor.

A mild sharpened finite factor is also explicit: for t=m−1>=1, the ratio q t/[(B+qt)log(1+t)] has derivative sign of [(1+t)log(1+t)−t]/t²−q/B. The first term is decreasing (integrate log(1+t) or its derivative), so the ratio is unimodal with a maximum, and its minimum for 1<=t<=k−1 occurs at an endpoint. In the summed bound one may therefore replace q/(B+q log k) by min{q/[(B+q)log2], q(k−1)/[(B+q(k−1))log k]}. This optional exact improvement charges all rail multiplicities rather than assuming they are independent.

This is a necessary positive cycle-product inequality, not an exclusion of every cycle.