# Sharp dyadic bands and bit-sign law for the three-port near-match

Transfer 404/5415, S204 (pinned archive session204 has no navigation header; use [multiport inverse RESULT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/multiport-inverse/RESULT.md) and [physical four-register control](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/multiport-control/RESULT.md)). Both are reviewed all-word identities. They give nonsharp bands for one fixed seed, two digit operations and closing readout. We solve exact fixed-length extrema and the bit influence sign in this same physical family, not arbitrary finite controls.

For an n-bit chronological word b1...bn, let V_j be its prefix integer, K_j=15*2^j-V_j. The source proves

    D=36 K_n+23+6T,
    T=7b1+sum_(j=2)^n b_j(K_(j-2)-b_(j-1)), s=1, B=(D-2)/3.

Expanding, D is a quadratic multilinear polynomial in the bits. For i>=2 the coefficient of b_i in D/6 is 15*2^(i-2)-6*2^(n-i); the first bit instead has 7-6*2^(n-1). Mixed terms for i<j are negative, with magnitude 1 for adjacent bits and 2^(j-i-2) when j>=i+2.

## Exact signs and extrema

Set a=floor(n/2), b=n-a. Every bit i<=a strictly decreases D when changed from 0 to1, regardless of all other bits, and every bit i>a strictly increases it. For i>=2 the upper bound on the bit difference divided by 6 is 15*2^(i-2)-6*2^(n-i), strictly negative if 2i<=n. The first bit is also negative for n>=2. For i>a, i>=2, the sum of prior mixed magnitudes is 2^(i-2), and of later mixed magnitudes is at most 2^(n-i-1) (zero at i=n). Thus the lower bound is 14*2^(i-2)-(13/2)*2^(n-i)>0 when 2i>n. The n=1 bit directly increases by6. This proves all bit signs without any optimization heuristic.

Unique minimizing word is 1^a0^b, maximizing word 0^a1^b. At n>=2 their exact values are

    D_min(n)=504*2^n+42*2^a+36*2^b-19,
    D_max(n)=585*2^n-45*2^a-39*2^b+65.

For n=1 the two values are 1103,1109; empty word D=563. To verify formulas, minimizing word has K_n=14*2^n+2^b and T=7*2^a-7. Maximizing word has K_n=15*2^n-2^b+1 and T=15*(2^(n-1)-2^(a-1))-2^(b-1)+1. Substitute in the exact D identity. Thus the entire family's interlength missing interval is exactly delimited by these attainable endpoints, between D_max(n) and D_min(n+1); monotone separation also follows from the archive's coarser bands. This does not assert that every value inside a band is attained.

For n>=3 the same bit bounds imply every individual bit flip changes D by magnitude at least 3*2^a. For early bits the upper bound magnitude is smallest at the latest early position (or directly at first bit); for late bits the lower bound is smallest at the first late position. At the odd central position the bound is exactly 3*2^a, and all others satisfy it too. Because changing a nonextremal word to an extremal word follows strictly improving signs, no other word falls within that distance of an extremum. This gives additional *internal* gaps next to both exact extremal endpoints, not a lower bound for spacing between arbitrary pairs.

## Coarse digit distribution

For random independent word bits write X=V_n/2^n and Y=sum_j b_j 2^(j-n-1) (reversed fraction). Prefix fraction V_(j-2)/2^(j-2) differs from X by at most 2^(-(j-2)). Substituting in the T sum gives uniformly T/2^n=(15-X)Y/2 + O(n2^-n). Therefore

    D/2^n=(15-X)(36+3Y)+O(n2^-n).

High and low bits are independent on disjoint finite windows, so (X,Y) are jointly asymptotically independent uniform [0,1] variables by the same [S201 digital-net argument](https://github.com/eliottcassidy2000/each-problem/commit/66c005f026b6c7c233477628ec7607cf259252d). Hence the fixed-length scalar distribution converges to the displayed bilinear random variable on [504,585]. This coarse full interval distribution does not fill all integral points and is compatible with the exact internal gaps just proved.

## Replay

For all binary words through n=12, evaluate the source's integer prefix formula, then compare interval extrema and every one-bit difference to the sign and magnitude criterion. All 45,057 bit comparisons agree. The first six min/max pairs are (1103,1109),(2153,2237),(4241,4499),(8357,9089),(16565,18293),(32861,36833). These checks do not replace the all-word algebra or independently reconstruct the 210 forest coordinates.

Archive lenses: S201 two-end bit discrepancy, S202 one-arc same-order gap, S200 punctured quadratic support. Peer [weighted prime source grammar](https://github.com/eliottcassidy2000/each-problem/commit/0b803658bc60f2644a1206e9173fee8359299186) prices exact physical words; this theorem instead finds a sharp scalar interval for the fixed multiport word family. The global eventual spectrum and F(8,137) remain open.
