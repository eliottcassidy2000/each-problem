# Transfer 2239 — All-height q-covering AP replacement gap spectrum

Source codex June17 S5, math commit 67d53a3048f694df480a2b240c837758b62a944e. The source separates the empirical principal q-covering floor 14/183 from the unit-residue-complete floor 7/89 and leaves general parked-private-obligation recursion open. We prove both floors uniquely over the full single AP deletion/one stranger architecture, at unbounded heights.

Define S_e={1,...,13} minus e, e=1,...,13, and new speed m outside S_e. Call an extension q-covering if every q=2,...,14 divides some member. Then m must be divisible by14. For e<=6 another multiple of e remains in S_e; every q<=13 is covered. For e>=7 the only member of {1,...,13} divisible by e was e, so require additionally e|m. These are sufficient. Hence allowed positive new speeds m are exactly multiples of h_e=14 for e<=6, lcm(14,e) for e>=7 (all >=14). Call a family unit-complete if S_e contains all unit residue classes mod14: precisely e not in {1,3,5,9,11,13}.

Let M(S)=max_t min_{v in S}||vt||. The complete table is:
e | core M(S_e) | step h_e | unique minimizing m | extension M | first tail m checked by bound | finite checks
---|---|---|---|---|---|---
1 | 2/15 | 14 | 14 | 1/8 | 196 | 13
2 | 2/17 | 14 | 70 | 9/83 | 154 | 10
3 | 2/17 | 14 | 14 | 2/19 | 112 | 7
4 | 2/19 | 14 | 42 | 5/53 | 126 | 8
5 | 2/19 | 14 | 14 | 2/21 | 126 | 8
6 | 2/23 | 14 | 98 | 9/109 | 252 | 17
7 | 1/7 | 14 | 14 | 1/11 | 28 | 1
8 | 1/8 | 56 | 56 | 1/9 | 112 | 1
9 | 1/9 | 126 | 126 | 14/131 | 378 | 2
10 | 1/10 | 70 | 70 | 1/11 | 140 | 1
11 | 1/11 | 154 | 154 | 14/157 | 770 | 4
12 | 1/12 | 84 | 84 | 7/89 | 252 | 2
13 | 1/13 | 182 | 182 | 14/183 | 2366 | 12

In particular the unique overall minimum among all q-covering AP extensions is 14/183 at e=13,m=182; among unit-complete it is 7/89 at e=12,m=84. Every row is strictly above 1/14, with uniform minimum slack 13/2562. This is a genuine all-height theorem for the named family, not an unrestricted covering-set lower bound.

## Exact certificate

For a finite distinct positive speed set S, the upper envelope maximum of the lower distance tents is attained at a breakpoint or intersection. Each distance tent's breakpoints have denominator 2v, and two linear arcs intersect at t=k/(v+w) or k/|v-w| because slopes ±v,±w and integer intercepts. Hence it suffices to test 0<=t<=1/2 by reflection at those rational denominators, inclusive. For each candidate t=p/q the minimum clearance numerator is min_{v in S} min(vp mod q,q-vp mod q). Compare ratios using exact integer cross-products. This enumerates M(S_e) and the extension minima without continuous optimization. At the small denominators used here integer products remain within exact safe integer range (verified by inspection); arbitrary-precision implementation also works.

For each e scan successive multiples m of h_e until the first unscanned m for which
 m M(S_e)/(m+V_e) > best
where V_e=max S_e. Transfer 2234 proved this sharp one-stranger lower bound by moving from a maximizing core witness toward a good stranger phase, losing at most V_e times the movement. The bound increases strictly in m, so all bigger m are excluded too. The table records that first unscanned m in the tail column. A total 86 exact finite extension maxima and thirteen core maxima were computed; each strictly greater tail bound checked by integer cross-product. Thus no assumption about unclassified private-obligation cases, asymptotic monotonicity of M(S_e union m), or rational interpolation is used.

The parked speed's private obligation is visible here: 14 is absent from every AP core, and for e>=7 that speed also exclusively pays obligation e. The distinction from unit-completeness now has exact minima in this architecture rather than competing numerical candidates. General mixed cores and LRC14 remain open.
