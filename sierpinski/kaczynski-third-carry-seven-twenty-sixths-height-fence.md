# Third carry: a 7/26 composite height fence, using the shortened square quotient

Continue the [second-resultant 3/11 fence](https://github.com/eliottcassidy2000/each-problem/commit/ce67633dcb3102ebc0ece11be09c0ee082520ce1) and Gauss's two-small-integer compiler https://app.slack.com/archives/C0CR5PHT4LR/p179886929454? (actual Slack message https://app.slack.com/archives/C0CR5PHT4LR/p1798869294553809). For each of the five odd squarefree noncube k, put L=ceil(log2(2k)). For n≥100L, every prime factor of a composite N=k2^n+1 satisfies
    26 h < 7 n + 17 log2 k + 22,  h=v2(p−1).
Thus the asymptotic upper slope is 7/26≈.26923077, below 3/11 and 22/81. The proof follows exact quotient identities, not prime-density heuristics.

Use the notation in our second resultant: a=min(odd factor coefficients), d=n−3h, b=(a³−k2^d)/(a2^h+1), c=a²−b2^h=(k2^d+b)/a. The earlier fence under n≥100L gives h<2d and d≥2. If h<d+L, then q=h−d<L and n=4d+3q≥100L gives g=d−2q>0; the desired inequality already holds, since 26h−7n=q−2g<L. Hence assume h≥d+L, so b,c positive odd, a>2^(h/2). Recall
   b<4k²2^(2d−h), c<3k2^(d−h/2),
   e=(c³−b²)/2^d a nonzero even integer.
Set q=h−d>0, g=d−2q=3d−2h and the third carry
   f=b c²−k²2^(d−q).
This is an odd integer because h<2d, and
   f2^q=2kb−e.                                      (1)
Since h<2d, the previous bounds imply
   |e|<27k⁴2^g, so g>−log2(27k⁴).                 (2)

If 2^q≤54k⁴2^g, then q−2g≤log2(54k⁴)−g <8log2 k+11, enough. Otherwise |e|<2^(q−1), so (1) and parity force f≥1 and b>2^(q−2)/k. Also
   f<(8k³+27k⁴)2^g≤35k⁴2^g.
The important shortening, not available from the original size bound on c, is
   c²=(k²2^(q+g)+f)/b < 4k³2^g+140k⁵2^(g−q) ≤144k⁵2^g.   (3)
Substitute b=(f2^q+e)/(2k) into this same product equation:
   (f c²−2k³2^g)2^q=2kf−e c².                    (4)

If g≥0, the coefficient on the left is an odd integer (f,c odd and the other term even), hence has absolute value≥1. Using (2),(3), the right side has magnitude
   <70k⁵2^g+3888k⁹2^(2g)≤3958k⁹2^(2g).
Thus q−2g<9log2 k+12.

If g<0, first suppose the coefficient in (4) is nonzero. Its absolute value is at least 2^g, since it is a rational with denominator dividing 2^(−g). The same bound on the RHS is now ≤3958k⁹2^g. Therefore q<9log2 k+12, and adding −2g<8log2 k+2log2(27) from (2) gives q−2g<17log2 k+22.

If that coefficient is ZERO, valuation forces g=−1. Then f c²=k³ and e c²=2kf; in particular e>0, so b²<c³. Bound (3) gives c²<72k⁵. Combined with b>2^(q−2)/k, we obtain
   2^(2q−4)/k² < b² < c³ < (72k⁵)^(3/2),
hence q<2+(3/4)log2(72)+(19/4)log2 k. With g=−1 this is again within the desired constant.

Finally q−2g=h−d−2(3d−2h)=5h−7d=26h−7n. This proves the stated strict 7/26 fence including the degenerate zero-leading-coefficient case, with explicit constants. A unit's 2-primary order modulo a composite N is at most the maximum prime-factor height, so this is also a forbidden interval for the base-3 order-height search. It still does not imply existence of any prime candidate.

A relevant distinction: the improvement comes from making the *smaller square quotient* c² short via the odd carry f, then taking a new linear resultant. Bounding c solely using its older real-size estimate misses the third-stage cancellation.
