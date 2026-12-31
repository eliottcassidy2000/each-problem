# Two and three added speeds on a scaled arithmetic progression

Let p be an odd prime, m≥1, M=mp, and let the base speeds be m,2m,…,(p−1)m. The peak of the base is 1/p, attained exactly at t=k/M with p∤k. Indeed the p points 0,mt,…,(p−1)mt on the circle have pairwise distances at least the base clearance; equality in the gap bound forces equally spaced points and hence a primitive p-th step.

**Theorem.** Two added speeds preserve the exact base peak for all p≥5 iff neither is divisible by M. Three added speeds obey the same criterion for all p≥11. These prime thresholds are sharp.

For a speed x let Q=M/gcd(x,M). Ignore Q=1, which necessarily kills the peak. Multiplication by x/gcd(x,M) is invertible modulo Q. A grid tick is bad for x if its phase residue has circular distance strictly less than Q/p from zero. For a uniformly chosen k mod M with p∤k:

* If p∤Q, phase residues are uniform mod Q. The bad fraction is (2 ceil(Q/p)−1)/Q; in particular it is 1/Q for Q≤p and at most 3/(p+1) for Q>p. The latter follows by writing j=ceil(Q/p)≥2, giving a bound (2j−1)/((j−1)p+1) maximal at j=2.
* If p|Q, the distribution is uniform on residues not divisible by p. Write S=Q/p. The bad fraction is 2(S−ceil(S/p))/((p−1)S)≤2/p.

Thus at p≥5 each bad fraction is at most 1/2, and any p-divisible order gives a strict inequality. If neither of two orders is p-divisible, the two bad sets intersect at k=lcm(Q_1,Q_2) mod M, an allowed tick since p does not divide it. The bad union cannot cover the grid.

For three additions and p≥11, if no order is 2 the bad fractions are at most 1/3, with equality only at Q=3. If all three equal 1/3 their bad sets are the identical condition k=0 mod 3, so again no cover. If order 2 occurs, impose k odd as well as p∤k; all order-2 additions are now good. For any remaining odd order the former marginal is unchanged (CRT). For an even order Q not divisible by p, phase residues are uniform among odd residues. The bad fraction is zero for Q≤p, is 4/Q≤1/3 for p<Q≤2p, and for Q>2p is at most 2/p+2/Q<3/p. For even p-divisible Q, S=Q/p≥2 and the numerator is at most S+1; denominator (p−1)S/2. This is at most 3/(p−1)≤3/10. Thus at most two remaining bad sets, each of conditional fraction ≤1/3, cannot cover the restricted grid.

**Sharpness.** At p=3,m=4, adding 3,6 forces both k≡2 mod 4 (clear the order-four speed) and k odd (clear the order-two speed). At p=5,m=2, adding 1,3,5 forces an odd k; the remaining eligible ticks are 1,3,7,9 modulo 10. Speed 1 fails at 1 and 9, speed 3 fails at 3 and 7. At p=7,m=8, adding 7,21,28 forces odd k modulo 8. For k≡±1 speed 7 fails; for k≡±3 speed 21 fails. Every added speed in these examples is nonzero modulo M. The maxima are strictly below 1/p by compactness. The exact values 2/7, 1/7, 4/29, respectively, can be replayed by enumerating t=j/(a+b) for all speed pairs: at a positive maximum below 1/2 some increasing and decreasing active distance branches meet, so (a+b)t is integral.

This is a preserved-peak criterion for a prescribed family and does not claim the general Lonely Runner bound.
