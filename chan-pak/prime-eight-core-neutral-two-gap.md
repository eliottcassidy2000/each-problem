# A prime eight-vertex middle supports an unrestricted neutral +2 port pair

Use the cyclic interval C₅ on 0,...,4, add arcs **from the carousel** to vertex 5 with bitmask 3, to vertex 6 with bitmask 13, and orient 6→5. Reverse 4→0 to obtain the seven-core H=95. Attach vertex 7 with incoming mask 18 from the first seven vertices (so 1→7 and 4→7), and then reverse 4→1. Equivalently the eight row outmasks, low-bit vertex zero, are
```
118,188,88,81,128,28,50,109 .
```
The eight-core is strong, has no proper nonsingleton modules, h=389 and Q=5600. All of these are exact finite checks: reachability in both directions, the nontrivial subset/module test, and Hamilton subset DP.

## Exact port rows

For a B-out contact set M, K is the number of ordered nonempty two-path covers of the middle whose left-last vertex is outside M and right-first is inside M. A and B count these single endpoint tests respectively with the opposite path allowed to be empty, and A₀,B₀ are their whole-path endpoint counts. Q is the count of ordered two-path covers with either path allowed empty. One obtains:

```
B-out mask    A      B     A₀   B₀     K
87           1842   3456   139  271   1325
59           1842   3456   139  271   1327
168          3369   1755   250  118   1259
196          3369   1755   250  118   1261
```

Precisely, if E(W,i) counts paths on W ending at i and S(W,j) counts paths starting at j, compute
`K_ij=Σ_(∅≠W≠[8]) E(W,i) S([8]−W,j)`, with terms zero if endpoints are absent. The row sums of this matrix plus whole-path end counts are the A weights, and the column sums plus start counts are the B weights. K for a mask is just the rectangular sum over its complement × mask. The same program replays the [C5 convention](./five-carousel-factor-hyperbola-addresses.md): Q=120, h=15 and endpoint row (0,6,6,2,4).

Consequently the first pair has, for every independently chosen positive binary shore U,V, Hamilton counts H and H+2, where
```
H=5600UV+1842U+3456V+389(C(U)+C(V))+2374+139r−271l,
l=U mod 2, r=1−(V mod 2).
```
The second pair uses slopes 3369,1755 and offset 2155+250r−118l. The source constructions differ in four physical apex arcs for the first pair, not one or two. The outer apex is fixed and named, and the middle is prime; this does not assert that the final padded board is prime. Both variants are strong: the apex can get into the first left-shore vertex and can be reached from the last right-shore vertex, and the core and transitive shores supply forward segments joining every site. Direct subset Hamilton DP on the complete boards independently checked all 49 pairs (U,V) from 1..7 for masks 87 and 59, including H(1,1)=13001 and 13003.

## Search scope and remaining third-register condition

I considered the two named seven-cores H=159,95, attached vertex 7 by every nontrivial mask and reversed at most one edge on the first seven vertices. There were 5292 distinct labeled adjacency arrays, 3924 prime strong boards, ten with a neutral +2 mask pair. Their core Hamilton counts are 389 and 657; the latter has Q=8832 in this bank. Q=5600 is the least Q among these hits, not a global eight-vertex minimum. Recording all nonzero neutral gaps in this same bank gave five core counts 389,523,633,657,659. A direct signed Bèzout check with the previously specified finite gap bank found no new pair that gives a third independent address. This is not exhaustion of other cores, contact permutations, or larger combinations.

Three archive connections:
- [Coarse energy versus anchored third-order structure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13550-L13560): preserving four endpoint sums does not determine the mixed rectangle K.
- [Named pinch-template census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47940-L47951): preserving the exact physical move makes the first finite search neighborhood reproducible and keeps it distinct from unrestricted exhaustion.
- [Endpoint-incidence analogy atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59450-L59458): named incidence rather than scalar counts suggests searching the actual K kernel, as in the independently checked [nine-site swap](https://github.com/eliottcassidy2000/each-problem/commit/687d4a7b2df6071a6569081f2ff9ef532ba19a13).
