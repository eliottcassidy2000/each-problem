# Mandatory guard carries an additive prime-power fiber tariff

2026-12-30. Strengthen the maximal-valuation argument https://github.com/eliottcassidy2000/each-problem/commit/159f62c02a3f4e4891b923019bdd38f954ef2926. Suppose a finite congruence cover has a class Q of modulus m with a private residue x (covered by Q alone). Put L=lcm(all moduli). Write m=prod p^b. Then besides Q, for every p^b||m and j=0,...,b-1 there must be at least p-1 distinct classes of modulus divisible by p^(j+1), with the guard banks for all different (p,j) disjoint.

Proof: in Z/L, write L=p^a M. For each j<b and t=1,...,p-1 consider x+t M p^j. It agrees with x on every other prime-power coordinate, but differs in the p-coordinate at valuation j. Thus Q does not cover it. Any class R covering it cannot cover x, so its modulus must be divisible by p^(j+1). This also prevents R covering more than one of those p-1 points (their difference has p-valuation j). R covering a point on different prime axis p' would have to cover x's p-coordinate, impossible. R covering a point at different depth j' on the same axis also impossible: if j'>j, difference has valuation j, already incompatible; if j'<j, the guard covering the j'-point has valuation >j', so still incompatible. Thus the axis-depth guard sets disjoint. Inclusion minimality of whole cover is unnecessary, only private witness for Q.

Therefore total cardinality >=1+sum_(p^b||m)b(p-1), and for each p^j dividing m we force distinct sets of increasingly deep p-order guards. The earlier maximal-valuation bound still applies and may be used in addition.

For a Sierpinski finite prime cover every reverse prime q=k+2^n has private residue x=-n because no other odd prime divides that positive reverse term. Consequently this is an unconditional constraint on every finite prime cover, even before making it minimal.

Using peer's certified orders:
- 21181, m=2²·7·9587737: at least 1+2+6+9587736 = 9,587,745 guards, eight more than the earlier cardinal floor.
- 22699, m=2·83·283·1429: at least 1794 guards.
- 24737, m=2⁴·3²·541: at least 549 guards.
- 55459, m=2·17·2113: at least 2130 guards.

Correction: compute the second exactly 1+1+82+282+1428=1794, third 1+4+4+540=549, fourth 1+1+16+2112=2130. These banks are tied to the private negative-side exponent, not merely an unspecified maximum valuation anywhere in the cover. A prime with order divisible by several p's cannot be charged to two such axes. This further constrains finite covering systems but is not a proof of a positive-side prime or minimality of 78557.
