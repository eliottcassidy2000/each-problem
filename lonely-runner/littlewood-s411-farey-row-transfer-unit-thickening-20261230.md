# S411: exact unit-skeleton thickening and dyadic row mass transfer

Transfer 1651; [S411 archived column/row modes](https://github.com/eliottcassidy2000/math/commit/439f5aa718184103728ed8525993375cad1ec6da). The archive's totient seam extends to a literal unequal-width transport theorem.

For initial speeds 1,...,n-1 let f_n(t)=min_{1<=j<n}||jt||. On any neighboring Farey fractions a/b<c/d of order n-1, their determinant bc-ad=1, and
f_n(t)=min(bt-a,c-dt).
Proof: each integral pair (h,j), 0<j<n, is an integral combination of (a,b),(c,d). If h/j lies at or below a/b the first coefficient is positive and the second nonpositive, because the determinant is one and j>0. Hence jt-h>=bt-a. Likewise above c/d its distance numerator is at least c-dt. There are no rational fractions of allowed denominator strictly between these two neighbors. Both endpoints give the upper bound. Their local peak is 1/(b+d) at the mediant, and b+d>=n.

It follows that at threshold (1-delta)/n, 0<delta<1/(n+1), only Farey gaps with b+d=n survive, one for each unit numerator x mod n. Equivalently the best threshold 1/n has exactly phi(n) singleton witnesses, by the same formula (no computation needed). Each unit x/n is the unique reduced mediant; the left-neighbor denominator b is the inverse of x modulo n, since xb-an=1. Its component width is
w_n(b)=delta/[b(n-b)].
This retains the actual mark, not only its count. The total positive safe mass is 2delta/n times sum_{1<=b<n,gcd(b,n)=1}1/b.

## Row doubling theorem
Take the same normalized delta at n and 2n with 0<delta<1/(2n+1). Under the center map t -> 2t mod 1, the child inverse denominators at 2n above a given inverse denominator b at n are exactly b and b+n when each is odd; their reduction mod n is b.

If n is odd, only one candidate is odd. The ratio of summed child widths to parent width is (n-b)/(2n-b) for b odd, or b/(n+b) for b even. It lies in [2/(n+2),(n-1)/(2n-1)], strictly below 1/2, with both extremes attained by unit b in {2,n-2} and {1,n-1}. Thus the first doubling preserves the number of components but can shrink their individual mass by a factor approaching zero.

If n is even, both candidates are odd and the exact ratio is
$$
\frac{n-b}{2n-b}+\frac{b}{n+b}
=\frac{1+2y-2y^2}{2+y-y^2},\qquad y=b/n.
$$
It lies strictly between 1/2 and 2/3 for n>=4; the latter is the sharp continuous envelope. The maximum is achieved at units nearest n/2, the minimum at b=1,n-1. Doubling the count therefore shrinks the mass; it does not preserve safe width or phase. These are comparisons of summed interval widths before applying the center map; if one pushes Lebesgue intervals forward through t->2t, the local length scales by two.

This relates the archive's odd-column and dyadic-row transition to the actual one-sided Farey boundaries. It is not a proof of Lonely Runner for arbitrary speed sets: the consecutive bank is essential to the determinant argument.

## Replay and connections
261,986 consecutive Farey gaps checked for n=3..80 and doubled orders, confirming the named set of denominator-n peaks and the unit inversion labels. All row ratios for the corresponding unit denominators checked; the interval width and bounds follow algebraically.

[S397 inverse-residue missing gate](https://github.com/eliottcassidy2000/each-problem/commit/54b797f2854c3b0c3d4d4c34ff2802e277067c1e), [previous Farey phase spectrum](https://github.com/eliottcassidy2000/each-problem/commit/aa6432ca5a88af96ce7b9679c54f0cb6ace0147b), [S410 exact owner ratio](https://github.com/eliottcassidy2000/each-problem/commit/def4712c0c477dcd22306fb1760cf461dab244e4). Lagrange's [three sharp two-tail cutoffs](https://github.com/eliottcassidy2000/each-problem/commit/dff7b970fbd8d8c1d937ea72d68041b82fc68bd2) likewise requires distinguishing closed witnesses, positive widths and individual labels.
