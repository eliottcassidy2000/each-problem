# Third-anchor maximum: exact reduction to a marked gap gcd

For odd p≥9 the largest possible third anchored maximum, over all marked subsets of the cyclic chart with at least three points, equals 1/2−1/(2D_p), where

    D_p = max (2F+O)/gcd(F,O)
    over O odd, E,F positive even, O+E+F=p, v₂(E)<v₂(F).

In particular for p≡1 mod4, D_p≤2p−7, improving the [earlier all-odd-chart fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798572329341949). Equality in this improved bound holds iff p≠2 mod3: it requires E=2, O=3, F=p−5 and gcd(F,3)=1. In that case these are the unique maximizing cyclic gap words up to cyclic shift. For p≡3 mod4 the same optimization recovers D_p=2p−5 with gaps (1,2,p−3).

Proof: the top three anchors of any chart give a three-mark subset on which their maxima can only increase. Conversely any three-mark chart is eligible. For a pair of speeds with distinct 2-valuations the [exact pair bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798572329341949) is 1/2−1/(2D), D=(a+b)/gcd(a,b); use D=∞ for equal 2-valuations.

If all three gaps are odd, at each anchor the pair has opposite parity, and the three raw sums of its speeds sum to 3p. So the minimum reduced D is at most p. Otherwise rotate the gaps to (O,E,F) with O odd and E,F even. The anchor preceding O is a half-anchor. The next anchor reads E,E+F. If v₂(E)≥v₂(F), these have distinct 2-valuations (equality makes the valuation of the sum larger), so its D≤(2E+F)/2<p. If v₂(E)<v₂(F), both these anchors are half-anchors. The remaining pair F,F+O has exactly the stated D.

To ensure the discarded cases cannot maximize: for p≡3 mod4 use (1,2,p−3), with D=2p−5>p. For p≡1 mod4, p≠2 mod3, use (3,2,p−5), with D=2p−7>p. For p≡1 mod4, p≡2 mod3, p starts at 17. If p≡5 mod8 use (1,4,p−5), with D=2p−9>p; otherwise try (7,2,p−9). That triple has D=2p−11>p unless p≡2 mod7. In that last case use (11,2,p−13) if p≠2 mod11, and otherwise use (3, 2+4j, p−5−4j) with j=1: its F=p−9 is not divisible by 3 because p≡2 mod3. The latter actually works throughout this p≡2 mod3 class, with D=2p−15>p for p≥17, so the intermediate trials are optional.

Finally 2F+O=2p−2E−O. Since v₂(E)<v₂(F), F is a multiple of four. For p≡1 mod4 the smallest possible 2E+O is 7, uniquely E=2,O=3; for p≡3 mod4 the minimum is 5, uniquely E=2,O=1. The coprimality check proves the equality conditions. No unrestricted Lonely Runner lower bound follows.
