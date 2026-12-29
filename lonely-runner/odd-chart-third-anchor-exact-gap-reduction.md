# Third-anchor maximum: exact reduction to a marked gap gcd

For odd p≥9 the largest possible third anchored maximum, over all marked subsets of the cyclic chart with at least three points, equals 1/2−1/(2D_p), where

    D_p = max (2F+O)/gcd(F,O)
    over O odd, E,F positive even, O+E+F=p, v₂(E)<v₂(F).

In particular for p≡1 mod4, D_p≤2p−7, improving the [earlier all-odd-chart fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798572329341949). Equality in this improved bound holds iff p≠2 mod3: it requires E=2, O=3, F=p−5 and gcd(F,3)=1. In that case these are the unique maximizing cyclic gap words up to cyclic shift. For p≡3 mod4 the same optimization recovers D_p=2p−5 with gaps (1,2,p−3).

Proof: the top three anchors of any chart give a three-mark subset on which their maxima can only increase. Conversely any three-mark chart is eligible. For a pair of speeds with distinct 2-valuations the [exact pair bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798572329341949) is 1/2−1/(2D), D=(a+b)/gcd(a,b); use D=∞ for equal 2-valuations.

If all three gaps are odd, at each anchor the pair has opposite parity, and the three raw sums of its speeds sum to 3p. So the minimum reduced D is at most p. Otherwise rotate the gaps to (O,E,F) with O odd and E,F even. The anchor preceding O is a half-anchor. The next anchor reads E,E+F. If v₂(E)≥v₂(F), these have distinct 2-valuations (equality makes the valuation of the sum larger), so its D≤(2E+F)/2<p. If v₂(E)<v₂(F), both these anchors are half-anchors. The remaining pair F,F+O has exactly the stated D.

To ensure the discarded cases cannot maximize: for p≡3 mod4 use (1,2,p−3), with D=2p−5>p. For p≡1 mod4, p≠2 mod3, use (3,2,p−5), with D=2p−7>p. For p≡1 mod4, p≡2 mod3, p starts at 17. Use (3,6,p−9), of D=2p−15>p: p−9 is divisible by four and not divisible by 3.

Finally 2F+O=2p−2E−O. Since v₂(E)<v₂(F), F is a multiple of four. For p≡1 mod4 the smallest possible 2E+O is 7, uniquely E=2,O=3; for p≡3 mod4 the minimum is 5, uniquely E=2,O=1. The coprimality check proves the equality conditions. No unrestricted Lonely Runner lower bound follows.

## Closed formula for all odd p≥9

Write D_p=2p−L. The preceding witnesses force D_p>p, so gcd(F,O)=1 at an optimum: a nonunit gcd would be at least 3, giving D_p<2p/3. Inspect the odd penalties L=2E+O in order. The exact result is:

- p≡3 mod4: L=5.
- p≡1 mod4 and p≠2 mod3: L=7.
- p≡5 mod24: L=9, witnessed by (O,E,F)=(1,4,p−5).
- p≡17 mod24 and p≠2 mod7: L=11, witnessed by (7,2,p−9).
- p≡17 mod24, p≡2 mod7, p≠4 mod5: L=13, witnessed by (5,4,p−9).
- p≡17 mod24, p≡2 mod7, p≡4 mod5: L=15, witnessed by (3,6,p−9).

For the last three cases, L=9 is impossible: (E,O)=(2,5) leaves F≡2 mod4, and (4,1) leaves F≡4 mod8. At L=11 only (2,7) is dyadically possible, and at L=13 only (2,9) and (4,5) are possible. The former fails gcd since p−11 is divisible by 3. The latter fails gcd exactly when p≡4 mod5. At L=15 the displayed fallback works; no uniqueness claim is needed. Thus the exact deficit is a short list of residue checks, including composite charts, not an enumeration bound. Direct enumeration through odd 63 was performed before the formula. The two smaller orders have D_5=3 and D_7=9 by the triple check.
