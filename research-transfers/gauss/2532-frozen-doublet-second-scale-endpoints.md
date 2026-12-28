# Transfer 2532 — the frozen generalized-doublet has an exact second-scale endpoint correction

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51008 (S78), accepted frozen one-fast-phase law for a doublet {f,f+g}. The archived equal/small-gap room certificates are finite results; here is a closed outer-gap limit inside the frozen model, with an exact periodic correction.

At slow x∈[0,1), base missing inner sector set M(x) is piecewise constant. In the f→∞ frozen model the fast state consists of independent uniform s∈Z/7 and u∈[0,1), and doublet colors are s and s+floor(7gx)+1[u≥1−{7gx}]. For each r mod7 define h_r(y)=max(0,1−7 dist(y,r/7)), where dist is circular distance. Then P(δ=r|x)=h_r(gx). Each hat integrates to1/7 on the unit circle. If base misses no sector, coverage probability1; misses one named a, 2/7−h_0(gx)/7 (subtract common-hit duplicate); misses two a,b, [h_(b−a)(gx)+h_(a−b)(gx)]/7; misses >2, zero. This gives exact frozen integrand retaining the actual color difference.

Choose a rational piecewise-quadratic periodic primitive F_r of h_r−1/7 (e.g. integrate from0, total integral0). On each maximal base interval [l,u] the integral of h_r(gx) is (u−l)/7 + [F_r(gu)−F_r(gl)]/g. Therefore as g→∞ the second-scale frozen coverage is exactly q0(B)+13q1(B)/49+2q2(B)/49 in the limit, and
p_frozen(g)=p_independent+D_B(g)/g,
where D_B is a signed sum of literal endpoint primitives divided by7, with minus sign for single-miss and two hats for double-miss. The residue function D_B is periodic in g with period any common denominator of the base endpoints, since F_r is periodic. This exact identity is *within the already frozen f→∞ model*; it does not claim uniform interchange when f and g both grow without a separation condition.

For an explicit error bound, F_r oscillation equals the area of the positive part of h_r−1/7, namely36/343 (triangle of height6/7 and base12/49; translation of r changes only the additive constant). If I1,I2 count base intervals with one and two missing sectors, respectively,
|p_frozen(g)−p_independent| ≤36(I1+2I2)/(2401g).
All constants are rational. This separates the common fast clock's conditional correlation from the second outer-gap average, and provides an exact endpoint bank for arbitrary gaps without scanning all g. A margin in the independent two-tail limit of a specific B then closes its frozen large-gap branch after a finite residue bound; the low-f and actual cap estimates remain separate.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f5c3082ca742fff4c500f6478ab8ec4b173153ea — resonance-sign series: signed terms cannot be replaced by absolute mass without loss
- https://github.com/eliottcassidy2000/math/commit/16689d229ab77f85a3c373869dfacf027979b622 — endpoint exponential sums: the same periodic boundary principle
- https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a — Hoffman/Delsarte eigenvalue bound: coarse concentration requires the actual marked carrier
