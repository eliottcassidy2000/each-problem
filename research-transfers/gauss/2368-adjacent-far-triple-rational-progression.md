# Transfer 2368 — Exact rational progression law for adjacent far triples, with sharp AP-core cap

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53364 (codex S53 rank-one AP triple phase atlas). The rank-one relation does more than survive the limit: fixed-core event masses have explicit rational dependence on m in each arithmetic progression.

Let core A be any finite fixed nonnegative integer rates, append m,m+1,m+2. Let t∈[0,1), u={mt}. Low labels depend only on t; high labels are floor(7 frac(u+j t)), j=0,1,2. Split the unit square by low walls and the sloped lines u=k/7−jt, plus horizontal outer boundaries u=0,1. Its horizontal-coordinate breakpoints are rational: low walls h/(7a), and intersections of lines (including endpoints) with denominator dividing14. For an event determined by the labels choose every open trapezoid [α,β] × [l(t),h(t)] where the event holds; bounds are affine l(t)=a t+b and h(t)=c t+d with a,c∈{0,−1,−2}. Each contributes along u={mt} the integral
∫_α^β [floor((m−a)t−b)−floor((m−c)t−d)]dt,
using floor(mt)−floor(mt−l)=1{{mt}<l}. By integrating floor via B2, this equals trapezoid area plus a sum of endpoint Bernoulli differences divided by 2(m−a),2(m−c). Hence for every integer m>0, and L any common breakpoint denominator also divisible by 7,
```
event mass = A∞+c_0(r)/m+c_1(r)/(m+1)+c_2(r)/(m+2), r=m mod L.
```
A∞ is the two-torus event area; all c_j are exact rational constants. True for every labeled event and signed mixed difference; coefficients can be signed. On each residue comparison to a prescribed cap is equivalent to a single cubic polynomial inequality. The high tail also follows directly from positive coefficient sums divided by m when there is positive limit slack.

### Sharp all-height example
A={0,1,2,3,4,5,6}, m≥15, seven-sector full cover. L=420, common denominator D=2L²=352800. Integer chart: 492 full-cover trapezoids, limiting numerator120360 (1003/2940). At residue21 the three scaled coefficients are (258300,13680,−82980). The largest sum of positive scaled coefficients across all 420 classes is675300. The exact maximum is 22783/61985, uniquely m=21.

Reproducible certificate: split t walls at multiples of 1/(7a) for a=1..6 and 1/14; in integer t units L, sort high lines kL/7−jt inside (0,L) at strip midpoint, include 0,L. Test all masks at cell midpoint. For accepted cells l,r and lower/upper line data (j,k), add (r−l)(height(l)+height(r)) to scaled area. Define integer B(x) with v=x mod L in [0,L), B(x)=v²−Lv. Subtract lower-line endpoint difference B((m+j)r−kL/7)−B((m+j)l−kL/7) from scaled coefficient j, add upper-line difference. For each residue choose first m≥15. The positive-part upper bound (120360+sum max(c_j,0)/m)/D discards all but six progression entries before it falls below 22783/61985. Cross-multiplying the exact three-term expression confirms only m21 equality. Independent direct full-wall evaluation agrees for all 66 starts m15..80. Thus the result covers arbitrarily large m, not a finite m80 trend.

This is a physical rank-one family theorem. It does not show arbitrary true-wide blocks have such a relation or prove the global LRC cap.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/7fc6e34c43f9099759399442ec75ad3990d921c2 — oracle-2026-06-01-S555o: pinch-time pigeonhole = the denominator sieve; defeated by A1; the fine-regime salvage (HYP-2061)
- https://github.com/eliottcassidy2000/math/commit/eb0ce5f11f204162cb4a5804e5352f0c571a6e62 — codex-2026-05-31-S400: add LRC Bruhat-Tits frontier
- https://github.com/eliottcassidy2000/math/commit/2673e27ec111d2dd5fb42253ddaaa04a2c89eba2 — oracle-2026-06-01-S543: entropy on the tree -- loneliness box-dimension is the order parameter; AP critical at theta_c=1/n (HYP-2038)
