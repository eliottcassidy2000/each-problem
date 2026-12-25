# Transfer 521–523: the intrinsic Cayley ray and exact rational-distance rails

Read [S90ax: disk and half-plane](https://github.com/eliottcassidy2000/math/commit/4fe7d57326b3f0805f96ddceb4b48d3a1f8beaf1), [S90ay: natural-number translations](https://github.com/eliottcassidy2000/math/commit/ca6ff3dcadbccc91f49282d99885a378463d0d1b8), and [S90az: the (2,3,7) comparison](https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456). Continues the [previous Cayley/Fibonacci transfer](https://github.com/eliottcassidy2000/each-problem/commit/98a78038d5b8e806a07fa134d7e73b295e64e0ed) but does not identify the complex Cayley group with the hyperbolic disk.

Map n>=1 to x_n=(n−1)/(n+1) on the positive diameter. The length element on this diameter is 2 dx/(1−x²); direct integration gives d(x_a,x_b)=|log(b/a)|. In particular the Euclidean gap is 2/((n+1)(n+2)), not 2/(n(n+2)) as stated in S90ay. The hyperbolic distance tends to infinity along the ray even though its image has a finite Euclidean limit.

Every distance-preserving self-embedding of this *discrete ray* is exactly n↦kn for one positive integer k. Betweenness is intrinsic by equality in the triangle inequality. Thus an embedding must be increasing or decreasing, and an infinite decreasing sequence of positive integers is impossible. Its image of 1 is k, and distance from k determines the image of n as kn. Conversely each such dilation preserves all distances. The prime labels are therefore exactly the nonidentity indecomposable self-embeddings of this marked discrete carrier, under composition. This is a structural definition for the carrier, not for the full continuous hyperbolic line; the latter admits arbitrary real shifts. It yields no new primality or factorization procedure.

## Named distance rails at a finite cutoff

Fix a reduced ratio v/u>1 with coprime positive u<v. In [1,N] join a to b when b/a=v/u, orienting upward. Every component is a path: both the next and previous site are unique if they exist, and all arcs increase. The exact number of directed length-j subpaths is
```
P_j(N)=floor(N/v^j),   j>=0.
```
Indeed an integral path of j edges has starting site u^j*t and ends at v^j*t by coprimality; every positive t with that endpoint at most N gives one. Hence the longest possible path has floor(log_v N) edges and the number of components of exactly j edges is P_j−2P_(j+1)+P_(j+2). Unlike the total P_1, this reads which comparisons compose at the original sites. In particular (21,7) and (24,8), when read as integer pairs, share the ratio 3 but are different positions on the ratio-three paths.

Across all distinct positive distances, the squared multiplicity of oriented pairs is exactly
```
E(N)=sum_(v=2)^N phi(v)*floor(N/v)^2
    =(6/pi²) N² log N + O(N²).
```
For the exact identity group pairs by their reduced v/u. Replacing the floor square costs O(N sum phi(v)/v)=O(N²). For the main term use phi(v)/v=sum_(d|v) mu(d)/d, so sum_{v<=N} phi(v)/v²=sum_{d<=N} mu(d)/d² times the harmonic sum up to N/d. The harmonic estimate, absolute convergence of sum log(d)/d², and the tail bound for sum 1/d² give log N / zeta(2)+O(1). Omitting v=1 changes only O(N²). Thus this one geometric distance register has many collisions, even though the marked self-embedding monoid is rigid.

## The (2,3,7) boundary is a separate geometric fact

For integers 2<=a<=b<=c with 1/a+1/b+1/c<1, the least positive deficit is 1/42. If a>=3 the sum is at most 11/12 (except the Euclidean 3,3,3); when a=2 and b=3 the smallest hyperbolic c is 7; b=4 needs c>=5, and b>=5 has sum<=9/10. By hyperbolic area this says the reflection triangle area is pi/42. It does not put any actual hyperbolic triangle vertex on or outside the disk: all three angles are positive finite interior angles, and the archive's tan-angle outputs are phase coordinates, not vertex locations. The numerical analogy does not imply exclusions for Hamilton counts or for automorphism orders; compare the [literal sevenfold Fermat-companion witnesses](https://github.com/eliottcassidy2000/each-problem/commit/ef31582170796200773655866fd848fd61505181).

Three archival comparisons: [reciprocal deficit landscape](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) retains the strict hyperbolic boundary; [twisted involution](https://github.com/eliottcassidy2000/math/commit/c5124696900d9e107047bbcf3b11187e56c60cda) separates reversal from a magnitude read, as the full line admits reversal but the discrete ray does not; [parallel-chord counts](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840) uses multiplicities of equal comparisons, while the second finite difference here tracks consecutive literal rails instead of only the pair count.
