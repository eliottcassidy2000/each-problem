# A pointwise two-tent envelope for wide consecutive runner cores
     
This sharpens [the first-tent wide-core bound](https://github.com/eliottcassidy2000/each-problem/commit/68ec3d1c474b5c4e21b806e398e350d935013ae4) and the [two-sum-killer theorem](https://github.com/eliottcassidy2000/each-problem/commit/5959dd5705cb8539e06e3e6391c46675d546ffa7).

Let 3≤m<H and H≥2m−1, put q=m+H and μ=m/q, and fix x∈[0,1/2]. On the whole fiber ||qt||=x the largest clearance of {m,...,H} is exactly
```
G(x)=μ(1−x)                                             if m,H are not both odd;
G(x)=max{ μ(1−x), min((m+1)x/q, 1/2−Hx/q) }            if m,H are both odd.
```
The first branch is attained at t=(1−x)/q, and the second (when present) at t=1/2−x/q. Thus for *any number* of sum-multiple killers k_i q, the global answer is exactly max_{0≤x≤1/2} min(G(x), min_i ||k_i x||). Any possible higher-cell improvement on a wide core is confined to one literal half-turn branch, and only when both endpoints are odd. This does not decide whether three killers can realize such an improvement.

## Cells away from 0 and 1/2

Use reflection to restrict to [0,1/2] and cut into order-H Farey cells. Every denominator d≤H has an endpoint runner K_d=d ceil(m/d) in the core. If neither endpoint denominator is 1 or 2, the two-ray bound is B=K_d K_e/[de(K_d+K_e)], where d+e>H. If d,e≥m this gives B≤1/(H+1)≤μ/2. If 3≤d<m≤e, write R=ceil(m/d)≥2. Then B=R/(Rd+e)≤R/[H+(R−1)d+1]≤μ/2, using m≥2R and (R−1)d+1≥2R. Both cannot be below m. Thus none of these cells beats the first tent, which is at least μ/2 on the entire fiber parameter range.

The denominator-one cell on the left is [0,1/H]. Its exact tent is min(mt,1−Ht) centered at 1/q. Set y=q|t−1/q|≤1. Either side has clearance at most μ(1−y)≤μ(1−x), since x=||y||≤y.

## The denominator-two cell

The neighbor of 1/2 on its left has odd denominator e, the largest odd integer ≤H. Write δ=1/2−t, so 0≤δ≤1/(2e). The smallest even speed E in the core equals m or m+1, and the largest odd speed O equals H or H−1. The core clearance is at most min(Eδ,1/2−Oδ): for the even speed its distance to an integer is at most Eδ, and Oδ≤1/2 for the odd speed. We have qδ≤q/(2e)<1. For H odd this is immediate; for H even, m≤(H+1)/2 and H≥6 give m<H−2.

If q is odd, qδ=1/2±x. For the minus case use Eδ≤(m+1)(1/2−x)/q≤μ(1−x). For the plus case use 1/2−Oδ≤[(m+1)/2−(H−1)x]/q≤μ(1−x), since m≥3 and H≥m+1.

If q is even, qδ is x or 1−x. When both endpoints are even, E=m and either possibility is dominated by μ(1−x). When both are odd and qδ=1−x, use O=H to get 1/2−H(1−x)/q≤μ(1−x). The remaining odd/odd case qδ=x is just the displayed alternative branch. At t=1/2−x/q, all even speeds have distance v x/q and all odd speeds have distance 1/2−v x/q, because Hx/q≤1/2. Thus the alternative branch is attained. This completes the exact fiber proof.

The increasing edge of the alternative branch beats the first exactly for x>m/(2m+1); its decreasing edge beats the first for x<1/2. Its apex is at x=q/[2(q+1)]. The remaining three-killer question is therefore whether their simultaneous tooth constraints can force a global winner into this short band while cutting off the earlier first-tent optimum.
