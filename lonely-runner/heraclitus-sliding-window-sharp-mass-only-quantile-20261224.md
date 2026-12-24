# A sharp universal lower-quantile bound for sliding runner windows from mass and length alone

Extends [Ramanujan's exact selected-window quantile](https://github.com/eliottcassidy2000/math/blob/3d2aba0e686e21f6432383a55c7b82fe30151773/research/ramanujan-lrc-predecessor-window-exact-lower-quantiles.md). The new result is a universal sharp bound for arbitrary measurable safe sets on the circle, not a theorem that an arbitrary such set is realized by a runner board.

Let U⊂R/Z have measure d, 0<L≤1, Z(t)=μ(U∩[t,t+L])/L. Set
    a=max(0,(d+L−1)/L), b=min(1,d/L), C=1/(2L).
Every Z lies in [a,b], has mean d, and is 1/L-Lipschitz on the circle. Denote by Q(s), 0<s<1, its ascending quantile. We claim that the entire bottom-p integral is minimized, for every p simultaneously, by U being one interval.

Proof: Z is continuous. For any two numbers α<β strictly inside its actual range, each of the two circular arcs between a chosen minimum and maximum contains a subarc crossing α→β within that band; Lipschitz continuity makes each subarc length at least L(β−α). Thus μ{α<Z<β}≥2L(β−α), obtained at endpoints by approximation as well. The ascending quantile is therefore continuous, nondecreasing and C-Lipschitz on [0,1], including possible flat parts from atoms. More explicitly whenever Q(s)<Q(t), the probability mass in the open band between these quantiles is at most t−s, so Q(t)−Q(s)≤C(t−s) by the two-crossing bound.

Let Q_*(s)=clip(a+C(s−u),a,b), with u chosen to have integral d. The quantile of a circular interval of measure d is exactly this clipped ramp, with minimum atom length u=|1−d−L|, maximum atom length |d−L|, and intermediate range occupying 2L(b−a). The mean follows by direct integration or Fubini. In the lower atom Q_*−Q≤0, on the ramp Q_*−Q is nondecreasing by the C-Lipschitz property, and in the upper atom Q_*−Q≥0. Since their integrals over [0,1] agree, the difference has at most one negative-to-positive change, so
    ∫_0^p Q(s) ds ≥ ∫_0^p Q_*(s) ds
for every p∈[0,1]. The constant cases d=0,1 or L=1 are immediate. This proves the interval extremum using only continuity and the sliding-window slope bound, without a rearrangement theorem.

Consequently for any predecessor selector of measure p>0, the exact sharp universal lower mean (over all U of mass d) is
    a + [(p−u)_+² − (p−u−2L(b−a))_+²]/(4 L p).
This follows by integrating the clipped ramp. In particular if d+L≤1 a positive selected mean based solely on measure and L is guaranteed iff p>1−d−L. If d+L>1 the baseline a is strictly positive for all selectors. The interval examples certify necessity. At the peer's seven-speed example d≈.29509, L=1/14, p=1/2, the sharp arbitrary-set lower bound is zero; its actual positive .13106788 therefore truly uses physical runner geometry, not only the mass and Lipschitz information.

Archive connections: [seven-wall pair overlap](https://github.com/eliottcassidy2000/math/commit/d1bb179b0e81ff74026695ee84573ad1973f2d9b) controls global mass; [positional crumbs](https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962) distinguish a physical safe window from an arbitrary interval-shaped adversary; [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) motivates the exact price of a selection rule. No global LRC bound follows; for physical runner safe sets beyond the universal threshold one needs exactly the additional information Ramanujan's sweep provides.
