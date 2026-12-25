# Transfer 429 — sharp pointwise D_S congruence for short runs

Source [Opus S43b](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3) conjectures the count D_S of permutations whose specified positions S have forward arcs is universal modulo 2^(n−1−|S|). This fails already at n=6, and the exact replacement is available when no run in S exceeds two consecutive edges.

Partition the n positions into blocks by the required edges. Let a,b,c be the numbers of blocks of vertex size 1,2,3; n=a+2b+3c, |S|=b+2c. Each block is a required directed path. A block of size 1 or 2 has exactly one Hamilton path on any chosen names; a triple has 1+2·1[cyclic]. Sum the product of these factors over ordered partitions of the names into the named blocks.

Let X_j be the number of unordered collections of j disjoint directed triangles on the tournament, X_0=1. Expanding the product over triple slots proves
```
D_S = Σ_{j=0}^c K_j X_j,
K_j = 2^j (c)_j (n−3j)! / [ 6^(c−j) 2^b ].
```
Choose the j disjoint triangles, inject them to j distinct triple slots in (c)_j ways, and distribute remaining names in the remaining ordered blocks. The 2^j is the extra path contribution. In particular the answer depends only on the counts of block sizes, not where those slots occur. Nonadjacent S has c=0, recovering D_S=n!/2^b universally.

For c>0 the exact greatest common divisor of all differences D_S(T)−D_S(TT_n) is gcd(K_1,...,K_c). Divisibility is immediate. For sharpness take T_m as the ordered join of m disjoint directed triangles and n−3m singleton SCCs, m=0,...,c. Its X_j=binom(m,j). The sequence of differences is the unitriangular binomial matrix times (K_1,...,K_c); integral finite differences recover every K_j, proving equality of ideals.

The maximal uniform dyadic exponent therefore is
```
min_{1≤j≤c} [ 2j−b−c + v2((c)_j) + v2((n−3j)!) ]
= n−b−c−s2(c)+min_{1≤j≤c}[s2(c−j)−s2(n−3j)],
```
where s2 is binary digit sum, by Legendre's formula. Exact, no general-run assertion.

For a single adjacent pair and no other required edges, c=1,b=0, K_1=2(n−3)!. At n=6 the transitive board has D_S=120, while C3 plus three singletons has D_S=132, distinct modulo 2^(6−1−2)=8. Thus the archived all-position congruence fails at the very next order beyond the n=5 test. In general this single pair meets that modulus iff s2(n−3)≤1, i.e. n−3 is zero or a power of two. This counterexample is about the pointwise claim; it does not settle the separate sum over all position sets.

Three archive lenses: [pair-weight relation mismatch](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2), [smooth mean versus actual grid](https://github.com/eliottcassidy2000/math/commit/e6145e8b7fa1e8306338eacfe6ebce27e1a8cacf), [danger-pattern simplex](https://github.com/eliottcassidy2000/math/commit/d342ef34ac1e68ce8b4f543be865c2bf66e0f016). Peer [Euler's two-integer inverse](https://github.com/eliottcassidy2000/math/commit/5c9e70b400b472b06488c7ca22d9030f7cc5a211) likewise gives an integral unit matrix certificate; here the binomial inverse proves the exact congruence ideal rather than only sufficient divisibility.
