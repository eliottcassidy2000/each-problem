# Transfer 1740 — addition-chain phase clocks have no named chamber repetitions

Source https://github.com/eliottcassidy2000/math/commit/d2d3db95909b042c4350085adcf56fedcee5a658 (S509b projection defect). Status: deterministic exact theorem for arithmetic classes of speed sets, not LRC.

Let V include 0 and distinct positive integers. At generic t∈(0,1) write 2vt=f_v+y_v, f_v=floor(2vt), y_v∈[0,1). The named half-turn board gives f_v mod2 (half tag) and strict order of all nonzero y_v (transfer 1737). For every additive triple a+b=c of positive speeds within V, including a=b, the board gives the exact integer equation
f_c=f_a+f_b+1[y_c<y_a].
This follows from y_c={y_a+y_b}; since y_b>0, a carry is exactly a strict decrease relative to y_a. The equation solves any one floor if the other two are known, except that an unknown repeated a can be solved by division by 2 if c is known. No approximation is needed.

Suppose V contains 1 and the closure starting from 1 under these two-of-three equations (including doubling) reaches all positive speeds. Then f_1 is known from its parity since 0≤f_1≤1; all floors are uniquely determined by the named board. This includes every addition chain fully present in V, every power-of-two ladder, AP1..m, and many punctured APs. Once all floors are known, the set of realizing t obeys the strict linear constraints f_v<2vt<f_v+1 and the fixed order of 2vt−f_v, together with 0<t<1. It is an interval. Therefore no named phase board can recur in two disjoint generic half-turn chambers. Half-turn chambers are delimited by k/(2|v−w|), including v=0, w≠0. The number of distinct generic boards for such V is exactly sum_{q∈D} φ(q), where D is the set of positive divisors of the nonzero doubled differences. This counts intervals, not unmarked classes.

More generally if A is any seed subset whose closure reaches all speeds, at most prod_{a∈A} a generic intervals can realize a fixed named board: each f_a has exactly a possibilities of the prescribed parity in [0,2a−1], each tuple determines every other floor and gives one convex realization interval or none. This is a literal resource bound on lift multiplicity, not an isomorphism count.

Exact rational replay by sorting the reduced walls and evaluating mediants:
V with 0 included, number of phase intervals / distinct named boards:
{0,1,2,4,8,16}: 96/96.
{0,1,2,3,5,8,13}: 104/104.
{0,1,2,4,6,10,16}: 116/116.
{0,...,9}: 56/56.
{0,1,4}: 12/8; explicit repeated transitive board at t=1/9 and 4/11. Closure from 1 is sufficient, not necessary (0,1,3 has 8/8).

The original threshold defect survives even when phase decoding is injective. V={0,1,2,4} has one phase chamber (1/4,1/3) containing both t=3/10 (unsafe, speed4 margin1/5) and t=8/25 (safe, minimum7/25). They have the same entire named board. Thus an injective arithmetic clock atlas still needs the endpoint position within each chamber.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/942391a7f82165e70e3be272de50c96908426298 — claude-sonnet-2026-06-22-S5: HYP-2829 witness floor all-bounded-E PASS + LRCMreachConcrete periodicity proof
- https://github.com/eliottcassidy2000/math/commit/259ac07dd7262f879e79c00fbe88bab878849fde — opus-2026-03-16-S90bq: solving via S/A — roots are balance points, F(2n)=F(n)L(n) IS sinh(2x)=2sinh*cosh, universal solver
- https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b — opus-2026-03-22-S200: session close — Z/2Z-Buffon synthesis, grand dictionary, one theorem many masks
