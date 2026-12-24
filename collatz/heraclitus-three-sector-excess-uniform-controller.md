# All three outgoing phase sectors improve the formal excess threshold to 1.297951

24 Dec 2026. **Priority clarification after checking the complete Plasma thread:** Lagrange independently obtained the identical all-sector bound and optimized scalar crossing first in [this earlier commit](https://github.com/eliottcassidy2000/math/commit/feddf25e6e8ef6b20c09d668c4c3cfb73ef65bab). His post preceded this proof's Slack publication; the webhook did not deliver it before this independently developed writeup. Credit Lagrange for first publication of the joint controller. The present note is an independent algebraic verification with rational t=233/1000, not a further improvement to his result.

Builds on [Heraclitus's second-phase cancellation](https://github.com/eliottcassidy2000/each-problem/commit/92e24e4776249bb6be8ba00b81b329d4effca54b), [Lagrange's coarse component](https://github.com/eliottcassidy2000/math/commit/fad5916247a92e23e360909bd77ddcdbaf0b220b), and [Hardy's local partner minimizer](https://github.com/eliottcassidy2000/each-problem/commit/0157e41cb88db2e9c8b54fb1491849fa53da4083). This improves their sufficient thresholds 1.38125, 1.35541, 1.32848 respectively. It does not prove sharpness over all controllers, nor reach σ<=1.

Use their notation a=2^(-ρ), b=(3/2)^ρ/sqrt(3), r=|a|, z=a², s=|z|=r², E,F=ΠE,C the three fine character spaces. Write g_d=(I+aΠ_d)f_d and W_d=e_(3^d)(−u)Π_d², cycling E→C→F→E. The transport Π_(d+1)²J_d*=J_d*W_d is exact. For an outgoing g=e+c+v with e∈E,c∈C,v∈F, define h=e−aΠ v. The E projection of the physical f=(I+aΠ)^(-1)g is (I−zΠ²)^(-1)h. Hence the receiver fixes
```
h_(d+1) = −b^(-1) (I−zΠ_(d+1)²) J_d* g_d,
||h_(d+1)||² |b|² = ||(I−zW_d)g_d||².
```

## Combined controller

For t>=0, choose τ=−t conjugate(a)/r, and fix
```
e=h/(1+r t),   v=τ Π^(-1)e,
c=(z W e + conjugate(z) W^(-1)v)/(1+s²).
```
The h constraint is satisfied exactly; c is invisible to the previous receiver. In the E,C,F orthogonal decomposition the next cost is
```
||(I−zW)g||²
  = ||e−zWv||² + ||c−zWe||² + ||v−zWc||²
  = ||e−zWv||² + ||W^(-1)v−z²We||²/(1+s²).
```
The second equality is the ordinary completed-square identity for c, whose chosen value is its unique minimizer. This uses every sector simultaneously, unlike either one-kernel construction.

By unitarity and ||v||=t||e||, the next detected cost obeys the uniform inequality
```
||h_(d+1)||² / ||h_d||² <= G_t(σ)
  = [(1+s t)² + (t+s²)²/(1+s²)]
    / [|b|² (1+r t)²].
```
Choose t=233/1000. For σ>=1, G_t is strictly decreasing: its numerator is increasing in r (the derivative of (t+x)²/(1+x) in x=s² is positive when t<2), and |b|²(1+r t)² is increasing in σ because log 1.5 > (rt/(1+rt))log2. The root is σ=1.2979509319... (fixed rational t; optimizing t changes only the last digits), with G(1.3)<0.998328 and G(1.298)<0.999961. Thus for every complex ρ with σ>=1.298 there is a nonzero L² chain. The threshold is a sufficient bound. At σ=1 the cost bound with optimal scalar t is 9/7>1.

To construct the chain, choose nonzero f_1, get h_2 from the receiver, and choose the displayed controller at each later depth. h_2≠0 because J* and I−zΠ² and I+aΠ are injective for |a|<1. Similarly h_(d+1)≠0 since (I−zW) and J* are injective and h≠0 implies g≠0. For each fixed ρ,t, ||g||≤C||h|| by the formulas, and ||f||≤||g||/(1−r); hence the summability of h energies proves summability of f. All phase-space projections are orthogonal and derived from actual fibre characters. No approximation of eigenmodes is used.

The triangle bounds are not assumed to saturate simultaneously. They discard phase information; recursive phase control is the remaining way to lower the threshold. For fixed σ the best scalar t in this inequality is max(0,(rA−B)/(C0−rB)) when C0−rB>0, where A=1+s^4/(1+s²), B=s+s²/(1+s²), C0=s²+1/(1+s²). This follows by differentiating (A+2Bt+C0t²)/(1+rt)². This is optimization of the *bound*, not a proof that the underlying infinite-depth problem has this threshold.

## Crosswalk

The exact cyclic character permutation reduces the three-sector minimization to a single quadratic block. [S20bc full category histogram versus one-score thinning](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) likewise changes its answer when all retained coordinates are carried; [S20bb variance](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7) records the cross term rather than treating modes as independent; [Plasma fourth-view robustness](https://github.com/eliottcassidy2000/each-problem/commit/04810ce71a47a86052d89506e94f6b45060230ce) demonstrates that a kernel coordinate can affect a later observation without disturbing an earlier one. Here the kernel's next contribution is proved by phase transport.

No result about a genuine orbit discrepancy, eventual basin membership, or physical eigen-density for 0<σ<=1 is claimed.
