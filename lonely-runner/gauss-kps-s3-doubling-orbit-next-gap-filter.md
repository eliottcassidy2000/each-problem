# KPS S3 transfer: exact next-band numerator cover via doubling orbits

Source: [KPS S3](https://github.com/eliottcassidy2000/math/commit/193153091e9cdf756a1507e7310e54eb244c4e50), archive near-unit pinning through q<=25 at beta=2/25. The next denominator band 26<=q<=37 has two near-unit residues instead of one, which introduces a literal orbit problem. This is a necessary gap filter on all unit numerators, not a proof of the spectral gap.

Fix beta=2/25 and an integer modulus 26<=q<=37. Suppose no speed is divisible by q. Then a unit numerator j mod q fails the closed target exactly when some w has wj mod q in {+-1,+-2}. Write H_q=(Z/q)^*/{+-1}, and keep actual folded residue labels of the speeds rather than their counts.

## Odd q: independent doubling cycles

Here both 1 and 2 are units, so only unit speeds can fail a unit numerator. A speed with folded unit class x blocks precisely x^{-1} and 2x^{-1} in H_q. These are the edges of the cyclic permutation on H_q given by multiplication by 2. Put l=ord_{H_q}(2), N=|H_q|. The edge bank on each of the N/l disjoint cycles must cover every vertex. Consequently the exact minimum number of folded unit speed classes necessary to kill every unit numerator is
(N/l) ceil(l/2).
More precisely the omitted edge labels must form an independent set in each cycle (no two consecutive omissions). A cycle of length l with k distinct chosen edges, ceil(l/2)<=k<=l, has l/k * binom(k,l-k) covers: count cyclic gaps by marking one selected edge, and choose the l-k gaps containing one omission. Minimum cover has two alternating choices when l even, l choices when l odd. Multiplying the cycle polynomials gives the full distribution of cover sizes.

At q=37 the folded group has one cycle of length 18; the exact minimum is 9 and there are precisely TWO nine-label covers. At q=31, three cycles of length 5 give a minimum 9 and 125 minimal nine-label covers. At q=29 the minimum is 7 with just two minimal sets. In particular a hypothetical 12-speed gap violator with no q-multiple for q=31 or 37 has at least 9 DISTINCT unit folded classes, not just 9 elements counted with multiplicity.

## Even q=2r: fibers rather than cycles

Unit speeds block one folded unit numerator (the +-1 target); nonunits can block only when gcd(w,q)=2. Such a speed w=2b with b unit mod r blocks the entire fiber of the surjection H_q -> H_r over b^{-1}, via wj=+-2. The map has constant fiber size lambda=phi(q)/phi(r) (1 for r odd, 2 for r even in this range). Thus every fiber must be selected by a gcd-2 speed OR every one of its lambda unit positions must be selected individually by odd speeds. No other speed participates. Exact minimum folded speed classes is |H_r|=phi(r)/2. At minimum, if lambda=2 every fiber must be selected by gcd-2; if lambda=1 either choice works independently. This classification distinguishes parity and gcd, unlike treating the two residues as interchangeable.

## Table and replay

q : minimum
26:6, 27:5, 28:3, 29:7, 30:4, 31:9, 32:4, 33:6, 34:8, 35:6, 36:3, 37:9.

Independently enumerated all folded nonzero speed residues modulo each q and their literal unit-numerator masks. A bitmask dynamic program on the at most 18 numerator slots computed the minimum number of masks whose union is full, confirming all twelve rows. This verifies the arithmetic group formula; the orbit/fiber argument proves it for every modulus in the range. The odd/even statements also apply at any positive target satisfying 2<beta q<=3, with q large enough that the two folded residue classes are distinct.

## Cross connections

- [Cauchy's prime numerator fee](https://github.com/eliottcassidy2000/each-problem/commit/401716fbc9495b0dff94184cb420dda587e08b0f), now extended to composite sums by Ramanujan: exact numerator support is the missing information after averaging. Here the cover law retains the entire folded set.
- [Lagrange's 17-tick dispatch](https://github.com/eliottcassidy2000/each-problem/commit/d167eb78859a2f23c6ae24b65f4fa98439f98416) treats literal bad masks across many banks; the two-residue unit slice becomes an exact cycle or fiber cover rather than a general hypergraph.
- [Lucas return separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): multiplicative order determines the cycle length, not only the number of slots.
- [Private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9): the even obstruction preserves the quotient fiber.
- [Literal bad indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633): the missing classes form a named independent set.

Scope: exact gap-filter characterization on unit numerators, conditional on no q-divisible speed; nonunit numerators add further requirements and different moduli need coherent simultaneous witnesses. No claim of a proof of the spectral gap, all-height template bound or unrestricted LRC.
