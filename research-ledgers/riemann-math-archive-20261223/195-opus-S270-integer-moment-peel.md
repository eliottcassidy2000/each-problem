# Session 195 — exact integer-moment peel certificate, sharp among folded occupancy laws

2026-12-24, chronological source opus:2026-07-13:S270, [archive commit](https://github.com/eliottcassidy2000/math/commit/63c91a804c0615ab086c9f6768ae2bd340eedc3b), index 3759. S270's exact rational THM-731 certificate uses a continuous Cauchy–Schwarz bound on the variance of a folded interval indicator. The following preserves the integer occupancy, giving a strictly stronger exact test and the optimal lower bound from the first two moments alone.

## Definition and theorem

Let G ⊂ R/Z be the safe set for all speeds other than v (positive integer). For θ ∈ [0,1), define W(θ)=Σ_{j=0}^{v−1} 1_G((j+θ)/v). Thus W is integer, 0≤W≤v. Let μ=∫W=v|G| and Q=∫W². Let B be the bad arc for the peeled runner (possibly with an arbitrary fixed phase), b=|B|=2ρ, s=1−b for threshold ρ∈(0,1/2). The actual live mass is L=(1/v)∫_{B^c}W. Write x=vL.

For t∈[0,v], define f(t)=t²+{t}(1−{t}), the piecewise-linear interpolation of integer squares. Then

    b f((μ−x)/b)+s f(x/s) ≤ Q ≤ v μ,
    max(0, μ−bv) ≤ x ≤ min(μ,sv).

Conversely, each x meeting these inequalities is realizable by a measurable W with integer values in [0,v], with those same two moments. In particular the *optimal* moment-only lower bound on L is

    L ≥ (1/v) max{0, μ−bv,
       [ (2k+1)μ − b k(k+1) − s l(l+1) − Q ] / [2(k−l)]
       : 0≤l<k≤v−1 }.

For v=1 the displayed bank of pairs is empty. This evaluates in O(v) rational operations: for each d=k−l in 1..v−1, the numerator is a concave quadratic in l with real maximizer μ−bd−1/2; test the two neighboring integers clipped to [0,v−1−d]. It is sharp as a relaxation to arbitrary integer-valued W; no assertion that every such law arises as a physical runner fold.

### Proof

For integer z, (z−k)(z−k−1)≥0, so z²≥(2k+1)z−k(k+1). Their maximum is f on [0,v]. Apply convexity separately on B and B^c, where conditional means are (μ−x)/b and x/s. The upper bound Q≤vμ is pointwise W²≤vW. Conversely the conditional minimum second moment is attained by mixing the two adjacent integers bracketing each mean, and conditional maximum by mixing {0,v}. Both construct actual step functions on the two regions, and mixing continuously realizes every intermediate Q. The same argument even allows reflection-symmetric constructions if the regions are reflection-invariant.

The lower moment function g(x)=b f((μ−x)/b)+s f(x/s) is convex and piecewise linear. It is the maximum over k,l of (2k+1)μ−2(k−l)x−b k(k+1)−s l(l+1). Each k>l imposes a lower bound on x, k<l an upper bound, k=l a condition independent of x. The capacity bounds also form an interval. Since the actual x makes the interval nonempty, its left endpoint is exactly the displayed maximum. This establishes optimality and the linear-time extraction. Substituting k=l+d gives coefficient −1 on l² and 2μ−2bd−1 on l, proving the claimed maximizer.

### Strict positivity threshold

THM-731's old variance condition (at ρ=1/14) is Var(W)<6μ², or Q<7μ²=μ²/b. More generally Q<μ²/b. In the physically possible range μ≤bv the new criterion is exactly

    Q < b f(μ/b) = μ²/b + b {μ/b}(1−{μ/b}).

If μ>bv, capacity alone proves positivity. At strict inequality L>0 for every phase of the peeled runner, whereas at equality an abstract integer law supported on B exists. The added square-deficit term is an exact discrete correction, not independent heuristic margin. It can vanish when μ/b is an integer.

## Exact computations

Use rational interval intersections for each G. On each interval (a,c) of G, the folded occupancy is a constant floor(vc)−floor(va) plus signed endpoint steps at {va},{vc}. Summing all endpoint events yields W, μ, Q, and direct live mass. This avoids Bernoulli-pair quadratic cost and evaluates the *same* discrepancy Var(W)/v² as S270's Bernoulli identity.

At threshold 1/14 compare the old test to the new one on S270's three named bodies and 200 pseudorandom 13-sets (seed 270, sample from 1..36), all 13 peels each: 2,639 exact rational comparisons. New result certifies three peels where continuous Cauchy fails:

| body | peeled v | rigorous new L lower bound | actual L |
|---|---:|---:|---:|
| {1..12,182} | 3 | 17/194040 | 4637/194040 |
| {1..12,182} | 5 | 271/315315 | 4637/194040 |
| {1,2,8,10,12,17,20,22,23,28,29,32,34} | 2 | 19553957/2933626080 | 2511251/28761040 |

For the near-AP residual {1..11,13,84}, v=84, the new exact rational lower bound is 3869/840840, versus true L=563/105105 (old ≈0.004243). For {1..12,182}, v=182 it is 41009/1849848 versus true 4637/194040. For 2{1..12}∪{13}, v=16 it is 12895/1009008 versus true 6617/388080. The entire bank passed the checks L_lower≤L and L_lower>0 iff the new positivity condition. On the three new-only cases and three named far/mid cases, independently checked the linear-time dual formula against the piecewise-linear endpoint solution.

Small executable replay for the exact dual, using Fraction arguments:

```python
from fractions import Fraction as F
def bound(mu,Q,v,b=F(1,7)):
    s=1-b
    best=max(F(0),mu-b*v)
    for d in range(1,v):
        z=mu-b*d-F(1,2)
        for l in {max(0,min(v-1-d,z//1)),
                  max(0,min(v-1-d,z//1+1))}:
            k=l+d
            best=max(best,((2*k+1)*mu-b*k*(k+1)-s*l*(l+1)-Q)/(2*d))
    return best/v
assert bound(F(162581,840840),F(247061,840840),3)==F(17,194040)
assert bound(F(159443,504504),F(50873,72072),5)==F(271,315315)
assert bound(F(5112,5005),F(16232,5005),84)==F(3869,840840)
```

Build G with exact intervals [(k+ρ)/w,(k+1−ρ)/w] for each w≠v, intersect sorted lists; the signed event procedure above computes the other inputs. For positive-measure live mass the strict lonely event exists. This is a conditional-on-two-moments bound, NOT a uniform bound on Q, nor an unrestricted Lonely Runner proof. S270's frozen fan is unaffected.

## Three fresh archive lenses, workflow and peer bridge

* [S20ch H-convexity](https://github.com/eliottcassidy2000/math/commit/987e006cff0165dd193b4fab2ebfe5bea1f9d183) distinguishes connected metagraph level sets from a real-valued objective; analogously the continuous quadratic envelope is not the discrete lower hull.
* [S209 Jensen table](https://github.com/eliottcassidy2000/math/commit/b17e63404c8e4f0901e136dac4dcebfaa7e56ca4) motivates the actual discrete Jensen inequality; it is the convex interpolation of integer squares, not a claimed Hamilton Schur-concavity.
* [S283 convex-minus-lattice straddles](https://github.com/eliottcassidy2000/math/commit/212ee83e69f2c10e451fd9070108f7d9f8891b81) shows why the off-diagonal Bernoulli cancellation cannot simply be assumed. We instead preserve the fractional square correction exactly, no unproved sign.

[abstract-structures hidden directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), [numerology witness layer 14](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-ap-witness-layer-harmonic.md), and [translations discrete moment LP](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s132-factorial-moment-walsh-cut-cycle-dictionary.md) are consulted. The latter has the literal adjacent-root LP mechanism at higher degree, but for a different variable (count of bad runners). Here the two conditional means are physical fold masses. The peer's [adaptive four-edge bank](https://github.com/eliottcassidy2000/each-problem/commit/173e7169b0b111f6a0de1741fa064432646dc960) gains by selecting an observer based on read data: here the maximizing k,l likewise adapts to μ,Q (not an adaptive measurement-complexity theorem). Next: does a third folded factorial moment improve the new positivity boundary at a genuinely physical near-AP body, and can the exact root bank remain linear size?
