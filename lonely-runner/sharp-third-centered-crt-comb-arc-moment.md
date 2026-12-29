# Sharp third centered CRT-comb moment for arbitrary translated arcs

This complements [Euler's sharp even-order CRT-comb moments](https://github.com/eliottcassidy2000/each-problem/commit/b4bd5f578014e3b66378f16b5c19a43da6782f3f). For three complementary-factor speeds dU/u_i with pairwise coprime u_i and U=u1u2u3, the exact sharp absolute third centered box moment is **1/(6√3 U)** over all translated arcs and lengths. This is smaller than the odd Hölder absolute-moment bound and uses circular interval geometry. It is a restricted speed-family result, not a Lonely Runner proof.

By the cited CRT conditional identity it suffices to prove
  |∫(1_A−a)(1_B−b)(1_C−c)| ≤ 1/(6√3)
for arbitrary circle arcs with lengths a,b,c. Replacing either B or C by its complementary arc changes the sign and preserves absolute moment, so assume b,c≤1/2. Put t=length(B∩C), g=(1_B−b)(1_C−c), E g=t−bc. Then the centered integral is ∫_A (g−Eg). Its four constant values, on cells 11,00,10,01 respectively, are
  1−b−c+2bc−t, 2bc−t, 2bc−c−t, 2bc−b−t.
The one-side cells 10,01 always have nonpositive values; 11 is nonnegative since t≤min(b,c). The outside cell 00 may have either sign.

If only one cell type is positive, the absolute integral over any arc is bounded by the total positive mass because the complete integral vanishes. This handles disjoint or zero-length cases and 00 nonpositive. Otherwise 11 and 00 are the positive cells. As b+c≤1, when overlap is nonzero their union is not the whole circle, so cut the circle outside it. For nonnested overlapping intervals, the four regions occur cyclically as 11,10,00,01 (up to reversal); their signs alternate. The maximal absolute integral of a connected arc is bounded by the greatest absolute mass of one region: at extrema choose sign-change endpoints, one or three regions give one signed mass in absolute value (total is zero) and any two adjacent regions give the difference of two nonnegative masses. For nested intervals the negative one-side cell may occur in two pieces, but the same alternating argument bounds by the greatest *cell* mass. Coincident endpoints follow by continuity. Consequently for any A the absolute third moment is at most the largest of the four absolute cell masses.

Complementing B and/or C carries any chosen cell to 11, changing the sign of g−Eg as appropriate. So a universal bound for 11-cell mass over all b,c∈[0,1] suffices:
  M=t|1−b−c+2bc−t|, with 0≤t≤min(b,c), b+c≤1+t.
For fixed t, the bilinear function L=1−b−c+2bc attains extrema on the edges of this triangle in (b,c). On b=t or c=t its extrema occur at the corners. On b+c=1+t its maximum is (1+t²)/2 at b=c=(1+t)/2 and minimum t at the corners. Thus
  max L=max(1−2t+2t²,(1+t²)/2),
  min L=min(1−2t+2t²,t).
For the positive difference, t(max L−t) is the greater of t(1−t)(1−2t), t(1−t)²/2. The first has maximum 1/(6√3) at t=(3−√3)/6, while the second has max 2/27. For the negative difference, t(t−min L)=max(0,t(1−t)(2t−1)), whose maximum is the same by reflecting t→1−t. This proves the upper bound. Identical arcs A=B=C of length (3−√3)/6 attain it, since the integral then equals t(1−t)(1−2t). With the CRT residual arcs placed identically at that length (choose physical lengths t/u_i), the original centered moment achieves the exact positive constant divided by U; complementing one arc gives the negative constant. No rational-length restriction is imposed; if required, rational lengths approximate the optimum.

This proof explains why balanced residual semicircles give zero (opposite points flip all three signs) while a skew but common arc attains a nonzero extremum. It does not assert that coincident arcs maximize every larger odd moment; the four-cell connected-region argument is special to two other arcs.
