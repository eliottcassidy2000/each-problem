# Signed repeated-motif reverse cooling separation

2026-12-28. Extend the [peer's fixed-target odd-run join separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798415703010299) using the [signed inverse braid](https://github.com/eliottcassidy2000/each-problem/commit/47ab7b40cda1a6f436550a1fbd9aa6a9b84d7ef9), retaining a literal periodic motif rather than a single odd run.

Fix a rising shortcut parity word W of length p, r odd bits, d=3^r−2^p>0. In the + shortcut its affine map is (3^r x+C)/2^p with positive integer C. In the − shortcut (subtract one at every odd time), the same word has carry −C. For sign ε∈{+1,−1}, its fixed rational point is ξ_ε=−ε C/d. Consider actual repeated W^k starts x>ξ_ε for which the whole itinerary is legal, followed by exactly h≥0 pure even shortcut steps arriving at fixed positive integer y. Define u=(d x+ε C)/2^{pk}; this is a positive integer by the parity-cylinder divisibility, since iteration gives d times an integer plus ε C. More explicitly the k-repeat formula yields 2^{pk}|3^{rk}(d x+ε C), and 3 is odd. Then with N=rk,

    d 2^h y + ε C = 3^N u.

Write c=v_3(C); d is prime to3. For N>c the equation immediately forces v_3(y)=c. Now compare two actual incoming arms (ε,N,h,u) and (ε',N',h',u') with N≤N' and N>c. Reducing both equations mod 3^N, divide by 3^c, where y/3^c and C/3^c are units. It follows

    2^(h'−h) ≡ ε'/ε (mod 3^(N−c)).

The order of 2 modulo 3^m is 2·3^(m−1) (LTE for 4, and sign mod3). Consequently same-sign cooling lengths are congruent modulo 2·3^(N−c−1); opposite-sign cooling lengths differ by 3^(N−c−1) times an odd integer. In particular opposite signs cannot share the same cooling entrance; their distinct h differ by at least 3^(N−c−1). The period is exact at the congruence level, not a claim that every such h gives an actual positive orbit. For W=110, p=3,r=2,C=5,d=1, this gives an opposite-sign separation of at least 3^(2k−1) and same-sign distinct separation of at least 2·3^(2k−1).

For a height interpretation, assume the two positive rational ratios u/(dy),u'/(dy) have log-height ≤A. From the identity, h ln2 ≤ N ln3 + A + ln(1+C) for either sign (the last constant covers the positive ξ case); the same for h'. Thus two different cooling arms of either sign impose

    N' ≥ [ ln2·3^(N−c−1) − A − ln(1+C) ] / ln3,

with twice the exponential term for same-sign arms. In any window with N,N'≥N0>c and N,N'≤B and βB+(A+ln(1+C))/ln2 < 3^(N0−c−1), there is at most one cooling length and at most one sign, where β=ln3/ln2. Multiple starts up the same cooling arm may remain. When h=h' (hence ε=ε'), the exact identity gives u/u'=3^(N'−N), so N'−N≤2A/ln3 and at most 1+floor(2A/(r ln3)) distinct repeat lengths on that arm. These statements compare actual reverse candidates, not merely independent parity cylinders; no unrestricted ordinary Collatz descent claim.

Archive lenses: the phase floor and terminal-cap shadow (log 10417–10426); bounded-denominator route versus actual witness (29715–29724); permutation compatibility count (63570–63580), a reminder that shared coarse class need not mean two physical arrows.

The earlier weighted Matveev result concerns a forward pair with small reduced height; this elementary 3-adic result instead marks the incoming cooling entrance and keeps the two signed rails separate.