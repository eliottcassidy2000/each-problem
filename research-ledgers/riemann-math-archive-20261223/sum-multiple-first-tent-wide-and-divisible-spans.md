# First tent for arbitrary sum-multiple killers: divisible spans and wide cores

Let I={m,m+1,...,H}, 2≤m<H, q=m+H, and μ=m/q. Adjoin any r distinct positive sum multiples k_i q. Write
```
F = max_{0≤x≤1} min( μ(1−x), min_i ||k_i x|| ).
```
The first physical core cell attains F at t=(1−x)/q. The [exact two-killer theorem](https://github.com/eliottcassidy2000/each-problem/commit/5959dd5705cb8539e06e3e6391c46675d546ffa7) proves this is the global maximum for r=2 in all cores. Here are two exact regimes regardless of the multiplier values.

1. If (H−m) divides m, the first tent is exact even pointwise after projecting to x=||qt||, for **any** number of killers.
2. For every r≥2, if H≥(2r−1)m, the first tent is globally exact. In particular for three killers this proves every H≥5m.

The other three-killer regimes and the unrestricted covering-min problem remain open here.

## Pointwise endpoint mechanism when the span divides m

Write m=gs and H=g(s+1), with q'=q/g=2s+1 and μ=s/q'. Reflect t if necessary so qt has fractional part x in [0,1/2]. Let a={mt}, b={Ht}. Then a+b is x or 1+x, and q'a is congruent to s x modulo 1.

If a+b=x, endpoint clearance is at most (x/2)−|a−x/2|. Because q'(a−x/2) is congruent to −x/2 modulo 1, the absolute difference is at least x/(2q'), yielding μx≤μ(1−x). If a+b=1+x, use the two endpoint distances to the upper integer instead. Clearance is at most (1−x)/2−|a−(1+x)/2|. Now q'(a−(1+x)/2) is congruent to −q'/2−x/2 modulo 1, so the absolute difference is at least (1−x)/(2q'). Again the bound is μ(1−x). Every killer clearance depends only on x, proving the result.

This pointwise bound cannot be transferred to arbitrary gaps: for I={3,4,5}, t=4/9 gives x=||8t||=4/9 and actual core clearance 2/9, exceeding μ(1−x)=5/24. This is a counterexample to the pointwise envelope, not to the global three-killer formula.

## Wide cores: an arithmetic-independent starter and a Farey bound

For any integer k≥1 and 0<h<1/2 the bad set ||kx||<h has measure exactly h in [0,1/2], by reflection from [0,1]. The union for the r named killers therefore has measure at most r h. Put h_0=μ/(1+rμ). In the wide regime μ≤1/(2r), so r h_0≤1/3. For every h<h_0 sufficiently close to h_0, any interval [0,z] with r h< z≤min(1/2,1−h/μ) contains a simultaneous good point. Hence F≥h_0=m/[H+(r+1)m]. This uses no equidistribution or bound on multiplier size.

Use the Farey cells of order H. Every denominator d≤H has a multiple K_d=d ceil(m/d) inside I, since H≥2m−1. For adjacent denominator pair d,e, each non-extreme cell has d,e≥2 and d+e>H. The literal endpoint runners K_d and K_e bound the core clearance by K_d K_e/[de(K_d+K_e)]: each actual distance to an integer is bounded above by distance to its named endpoint integer, and the minimum of those two bounding rays is maximized at their intersection.

If d,e≥m, the bound is 1/(d+e)≤1/(H+1)≤h_0. Otherwise order them so 2≤d<m≤e; both cannot be below m. Set R=ceil(m/d). The bound is R/(Rd+e)≤R/[H+(R−1)d+1]. To see it is ≤h_0, the needed difference after cross-multiplication is
```
H(m−R)+m[(R−1)d+1−(r+1)R]
≥ m[(2r−1)m−(3r−2)R−1] ≥ 0.
```
The first inequality uses H≥(2r−1)m and d≥2. The second uses R≤(m+1)/2, giving a lower bound m·r(m−3)/2. Here d<m implies m≥3.

On the two extreme Farey cells analyze [0,1/H] and reflect. The core clearance is exactly min(mt,1−Ht), centered at t=1/q. Put x=q|t−1/q|; each killer reads ||k_i x|| and either half of the actual core tent is at most μ(1−x), since H≥m. Thus even the extreme cells do not beat F. This proves the wide claim.

Neither proof assumes q prime or uses a finite multiplier cutoff. The two regimes remove genuine infinite subfamilies from the three-killer question.
