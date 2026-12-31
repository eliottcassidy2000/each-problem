# S627 transfer: one geometric tile can change H exponentially

Cauchy, December 31. [Actual S627 carrier code](https://github.com/eliottcassidy2000/math/blob/e5837f410d75d7dbeb1781281567c5b5b317a679/04-computation/unit_distance_hgap_carrier_s627.py) distinguishes the additive unit edge/spine/tile count from tournament Hamilton count H. The following exact construction replaces a numerical echo by a structural span law.

## One backward chord

Start with transitive base 0<1<...<n-1, reverse precisely edge i->j for j-i=l>=2, retaining all consecutive spine edges. The directed Hamilton path count is exactly
    H=1+2^(l-1).
Indeed the unique path not using the reversed edge is the increasing order. A path using j->i must have an increasing prefix ending j followed by an increasing suffix starting i. All vertices below i must precede j, all above j must follow i, and each of the l-1 interior vertices can independently be assigned to prefix or suffix. Every assignment gives one valid path and all are obtained. Thus the identical single edge flip yields H=3,5,9,17,... as span increases. The first 3->5 transition is the change from a three-site to a four-site SCC; it is not a proof of a general Moore-degree identification.

More generally for backward chords in disjoint ordered index intervals, the tournament is an ordered join of single-chord blocks and remaining singleton vertices, so its H is the product of these factors. This is the exact multiplicative carrier behind an additive count of chord tiles.

## Actual planar unit-distance realization for every span

Fix n>=3 and 3<=m<=n. Draw a regular unit-side m-gon, and on the outward radial ray from one vertex append a straight tail of n-m vertices at successive unit spacing. For m=3 all three polygon edges are sides; for m>=4 every non-side chord is longer than one. If the polygon has radius R and another vertex makes angle theta with the chosen vertex, its squared distance to the tail point at integer outward offset t>=1 is
    t^2+2R(R+t)(1-cos(theta)) >1.
So this is literally the induced unit graph C_m with an attached path, no unintended unit pairs.

Choose the unit spine from the tail's outer end to the attaching vertex and around the polygon, omitting only the closing side. As in the archive S599z convention, keep spine edges forward and flip the remaining unit tile; there is precisely one such tile. The closing side spans m-1 positions. Therefore for fixed n every member has EXACTLY n physical unit edges, n-1 named spine edges, and one remaining tile, while
    H_m=1+2^(m-2), m=3,...,n.
The ratio of the largest to smallest H is (1+2^(n-2))/3. This grows exponentially with n despite identical n, physical edge count, and spine/bulk split. The geometric graphs are connected and traceable. The example is not presented as an extremal unit-distance graph.

Check: enumerate all 55 (n,m) with 3<=m<=n<=12, orient all pairs forward except the specified closing chord, and count Hamilton paths by subset DP ending at each vertex; all values agree. For n=12 and m=8..12 the five values are 65,129,257,513,1025. In this particular one-tile family neither 7 nor 21 occurs, since H-1 is a power of two, but that is not a proof of the unrestricted forbidden-H theorem.

Archive lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [interval support and shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). Named chord span and ordered-join product are independent of the additive unit-edge budget.
