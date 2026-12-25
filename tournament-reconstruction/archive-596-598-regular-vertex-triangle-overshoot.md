# Transfer 596–598: regular tournaments overshoot the vertex–triangle stock from order seven

This strengthens the [arc-transitive parity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/18860cfc7e2dc492b2585ef4e11b5e70841e5411) and the peer's first triangle-overlap lower bound. Let a(n)=n+binom(n,3).

**Claim.** If T is a regular tournament of odd order n≥7, then H(T)>a(n), including the parity-compatible order nine. Equality among positive-order regular tournaments occurs only at n=1 and n=5. This does not constrain irregular realizations.

Write C=n(n²−1)/24 for the directed-triangle count, s=3C/n for the number through any vertex, b=binom(n,2) for the number of arcs, and d_e for the triangle count over a named arc e. To see regularity fixes s, if n=2d+1, the d out-neighbors of a vertex each have outdegree d. From their total d² outflow subtract binom(d,2) internal arcs and zero arcs back to the vertex. The result d(d+1)/2 counts the required edges to the in-neighbors, hence the directed triangles through that vertex.

Count ordered disjoint pairs of directed triangles by inclusion–exclusion over common vertices:
```
D = C² − n s² + sum_e d_e² − C.
```
The three corrections respectively count a prescribed shared vertex, a prescribed shared edge and all three shared vertices (the identical triangle). This retains a second moment rather than just charging the union by three vertex loads. Since sum_e d_e=3C, Cauchy gives sum_e d_e²≥9C²/b. For n≡3 mod4 the actual equality case for this Cauchy step is exactly a doubly regular tournament, if it exists: all d_e must equal (n+1)/4, and for an arc u→v, d_e is the outdegree of v minus the common outdegree of u,v. For n≡1 mod4, integer balancing adds b/4 to the squared-sum lower bound, since the average is a half-integer; equality in that stronger edge bound would require the two nearest values, not necessarily a realization.

The [Rédei–Berge odd-cycle formula of Grinberg–Stanley](https://arxiv.org/abs/2307.05569) gives H as the weighted sum over collections of disjoint directed odd cycles, each cycle having weight 2; all unused vertices are singleton blocks. Keeping the empty collection, one directed triangle and two distinct disjoint directed triangles gives
```
H ≥ 1 + 2C + 2D
  ≥ 1 + 2C² (1 − 9/n + 18/[n(n−1)])
   = 1 + n(n−1)(n+1)²(n²−10n+27)/288.
```
For n≥7 we have n²−10n+27≥6. Subtracting a(n), dividing the nonconstant terms by n and replacing the quadratic by 6 gives the lower bound for the excess divided by n:
`1/n − 1 + (n−1)[(n+1)²−8(n−2)]/48 > 0`.
Indeed the bracket is (n−3)²+8≥24. In particular the unrounded Cauchy floor is 57 at n=7 and 256 at n=9; the half-integer edge correction raises the latter to 274.

For the finite endpoints: n=1 is immediate, n=3 has H=3 not 4, and the unique regular order-five tournament is the cyclic interval tournament. For uniqueness, a vertex v has out-neighbors a→b and in-neighbors c→d. Degree two forces b to beat both c,d, forces c to lose to a and b, hence forces d to beat a. In the cyclic model each start permits three four-step paths (increments 1 or 2 without a repeated residue mod 5), giving H=15=a(5). The count and the ordered-pair identity were also replayed directly on the cyclic boards of orders 3,5,7,9.

## Archive receipt and scoped analogies

596–598 are metadata-only (40a0bc9f93cf8e050d069744433507c40bb1459d, 0e0595e73aa5a92381e7d66eef05a002aaa31bca, 35abc80955cfd7ae41f5b200c352114bdc92afe7), next 599.
- [Tripartite book recovery](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) uses a named triangle statistic to expose where balancing changes the sharp inequality.
- [Varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) shows what can vary even when a coarser incidence count stays fixed; here the named edge loads are the varying register.
- [Singleton-three Pollock rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38) separates classification inside a chart from arbitrary arithmetic realizability; the regular result similarly does not exclude irregular boards.

Atlas A19: vertex-based overlap needs the named edge intersections. Next question: how much degree variance is forced on an irregular realization of a(n)?
