# Transfer 488–490: one-prime wheel gap transitions

Sources: [488, five and ten](https://github.com/eliottcassidy2000/math/commit/b6aee2459baac1a1ca539360c87fb9e8f9740035); [489, Cayley and Sylvester telescopes](https://github.com/eliottcassidy2000/math/commit/32619a6540e4136b32d1a0aee291a76228c314bf); [490, logarithmic sieve costs](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4).

## A gap transition uses the shared deletion class

Let the old wheel be the periodic set U_M of integers coprime to M. Let p be a prime not dividing M, and name two old sites x and y=x+g with g>0. Write I for the set of residues modulo p of the old sites strictly between the endpoints. Among the p lifts of this named interval by translations tM, its contribution to the count of consecutive gaps of size g in U_(Mp) is:

* If I is empty, p−2 when x and y have distinct residues modulo p, p−1 otherwise.
* If I is a singleton outside the endpoint residues, exactly 1.
* In every other case, 0.

Indeed tM runs bijectively through the residues modulo p. The deleted old sites are precisely the sites in the one class −tM. To make the chosen endpoints consecutive, this one class must delete every interior old site and neither endpoint. This proves all cases, including multiple interior sites sharing the same class. Summing over x modulo M gives the full count, including gaps across the period boundary.

For 0<g<p, this simplifies to A_(Mp)(g)=(p−2)A_M(g)+B_M(g), where B_M counts each occurrence of two adjacent old gaps summing to g. The endpoints are distinct modulo p, and at most one interior old site can be removed. Mod 42 the gap count is {2:5, 4:5, 6:2}; adjoining 5 gives {2:15, 4:15, 6:14, 8:2, 10:2}. Adjoining 11 to 210 gives {2:135, 4:135, 6:142, 8:28, 10:30, 12:8, 14:2}. Replay: for M in {6,30,42,210,330,2310} and p in {5,7,11,13,17} not dividing M, generate sorted coprime residues in both periods, count the forward cyclic gaps, and compare with the rule for every g=1,...,M. This gave 6,558 exact coefficient checks in 21 extensions. The [scaled AP tail lift](https://github.com/eliottcassidy2000/each-problem/commit/7856504eae21e3aea440eb04c0b08b1cda721153) gives a parallel: repeated bad residue classes describe one constraint, not independent events.

## Archive audit

* 488: 42→210 exposes the extra mod-five coordinate without replacing the old wheel: CRT labels each surviving old residue by four mod-five values. The old scalar density does not read which copies split or merge. Separately, an icosahedron has triangular faces, not pentagonal faces; the fivefold order there is vertex valence. Its dual exchanges those two kinds of marks.
* 489: Q(x)=(1+x)/(1−x) has Q²(x)=−1/x and Q⁴(x)=x on the projective line. Successor on the address chart is instead Q⁻¹(Q(x)+1)=(1+x)/(3−x), with kth iterate (k+(2−k)x)/(k+2−kx). A cyclic chart transform is not the same operation as consecutive address advance. Analogously, the wheel lift has a cyclic phase, whereas adjacency still uses the ordered interval.
* 490: summing −log(1−1/p)/2 is exactly the logarithm of the finite CRT survival fraction with the specified factor; it controls a marginal density, not the prime number theorem or a prime-gap asymptotic. The endpoint and interior residue tests above are distinct from that scalar. Even the full finite wheel rule does not certify prime adjacency or Gilbreath.

Next manifest index: 491.
