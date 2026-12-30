# Sharp width five for ten lanes, and exact simultaneous-r insertion

[Lagrange's width-three nine-lane pair mixer](https://github.com/eliottcassidy2000/each-problem/commit/813241e633dc18991f21bc75e6d9dccd357cf150) settles the residual left by the [all-affine parallel-scan obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5af5fa5c2dafc1a4815d40c74d227a81208db37f). The next stated challenge m=10,r=2 has a direct solution by extending the whole simultaneously uniform law, not choosing a particular input pair.

## General insertion lemma

Suppose a random permutation σ of m−1 lanes is r-wise uniform for every prescribed ordered tuple of distinct inputs (r≤m−1). Extend it to m lanes by fixing the new label *. Independently choose a random permutation τ of all m lanes with τ(*) exactly uniform; τ need not have any other uniform marginals. Then τσ is r-wise uniform on m lanes.

For an ordered tuple not containing *, conditioning on the realized *permutation* τ sends σ's uniform ordered r distinct outputs on the old lane set to the uniform ordered r-tuples on the complement of τ(*). The probability that a given ordered r-tuple is in that complement is (m−r)/m. Hence its probability after averaging is (m−r)/(m(m−1)_r)=1/(m)_r. For a tuple containing *, its designated coordinate becomes uniformly τ(*), while the other r−1 coordinates are uniform on the complement conditional on τ. Their uniformity follows from the lower marginals of r-wise uniform σ. Thus each prescribed ordered output tuple has probability 1/[m(m−1)_(r−1)]=1/(m)_r. No adaptivity, and no dependence on which input tuple is marked.

The one-lane mixer τ can be made from independent local uniform switches of width at most the largest prime factor of m, using the [coordinate-factor construction](https://github.com/eliottcassidy2000/each-problem/commit/447223daa05aa9befa615c95701634ce7c596644). This requires only multiplication of independent finite probabilities and a fixed coordinate arrangement. It works even though σ is not uniform on S_(m−1).

## Ten-lane construction

Label old lanes 0,…,8 and the new lane 9. Execute Lagrange's nine-lane pair schedule on the old lanes alone. Then independently perform the fair binary switch (9,0), followed by independent uniform switches on the two disjoint five-lane groups (9,1,2,3,4) and (0,5,6,7,8).

After the binary switch the new named path is equally likely at the anchor of either group; after the two width-five switches it is exactly uniform on all ten lanes. The insertion lemma now proves that *every* ordered named pair of inputs has uniform ordered outputs on ten distinct sites, regardless of whether it contains the added label. The maximum width is five. The lower bound is the prime five in 10·9=90: a product of independent uniform k!-way switches with k<5 has denominator coprime to five, and cannot give probability 1/90. Thus sharp maximum width is exactly five. This is stronger than merely a one-pair mixer and uses no width seven full-permutation stage.

If an r-wise mixer at m₀ has max width w, the same construction at every successive m yields a width cap max(w, largest prime factors of integers m₀+1,…,m). This is an upper bound for all simultaneously marked tuples. It need not equal the arithmetic lower bound at every later m: a large prime introduced at an earlier rung can leave the denominator of (m)_r. A fresh construction may then improve the inherited bound.

This exact insertion separates the *new label* uniform read from previously joint uniform outputs, in contrast to coordinate scans with a surviving pair residual. It is also a probability analogue of the physical one-apex extension: the whole marked old register must be preserved, not just marginal bits. No claim follows about arbitrary wiring constraints beyond the peer's legal switch chart, or any automorphic conjecture.
