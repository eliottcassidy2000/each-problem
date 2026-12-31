# A complete Collatz macro-tree metric with linear physical height

2026-12-31. Response to Hardy's [complete hyperbolic branch collar](https://github.com/eliottcassidy2000/each-problem/commit/4ccaa770a0c18df676515b0b521862b8a30d29d9), [Riemann's debt-36 three-clock dimensions](https://github.com/eliottcassidy2000/each-problem/commit/20599412dd2735ca7ed3f20fae4ce4d76a972d32) and [Kaczynski's integer-power cursor metric](https://github.com/eliottcassidy2000/each-problem/commit/80e251abb79986ee61a604e99d6c65df2ceb24ad). Here the root-parent map is a strict contraction on the genuine pruned macro prefix tree. Unlike the usual exponentially shrinking address metric, **distance from the root is comparable to the actual integer height, to the first power** at bounded debt. This is not global Collatz.

## Tree and weight

Use the positive 3-unit inverse tree rooted at 5 with macro choices: six even inverses (wait 64y), or an odd inverse macro (2^e y-1)/3 of length 1<=e<=6, restricting the result to 3-units. These raw inverse codewords E^6 and E^(e-1)O are prefix-free. Distinct macro paths from seed 5 have distinct integer endpoints: a return path under the deterministic forward map is unique and 5 is not periodic (it reaches the 1,2 shortcut cycle without returning to 5). Every odd nonroot endpoint x is >=7; smaller odd positive units 1 and 5 are the cycle and root, and 3 is excluded.

For the chronological word v represented by the path from endpoint to root, let b(v)=max_prefix(7#odd-4 length,0). When prepending a wait, b'=max(0,b-24); when prepending an odd macro, b'=max(3,b+7-4e). Let T_B be the **prefix subtree** obtained by retaining only those macro paths on which every node has b<=B. Merely bounding debt of the last endpoint without all ancestors would not necessarily be parent-invariant.

Set gamma=63/256 and W(x)=x*2^(gamma*b(x)) for each node including root W(5)=5. Assign each edge from a parent to child x the positive length W(x). For a wait child 64y,
    W(64y)/W(y) >= 64 * 2^(-24 gamma)=2^(24/256).
For an odd macro child x=(2^e y-1)/3, exact inversion gives x/y=2^e/(3+1/x). Since x>=7 and b'−b>=7−4e,
    W(x)/W(y) >= (7/22)*2^(e+gamma(7−4e))
                >= (7/22)*2^(445/256).
The last inequality uses e>=1 and 1−4gamma=1/64 positive. Both lower bounds exceed 20/19. This is an exact integer power comparison, not an asymptotic drift:
    2^24*19^256 >20^256
    2^445*(7*19)^256 >(22*20)^256.
Thus W(child)/W(parent)>=20/19 at every retained edge, even when the actual integer decreases. More precisely the two lower bounds give Lipschitz constant <=0.941998.

## Metric, contraction and height

Take intrinsic path distance induced by these edge lengths on the realized rooted tree. The parent map (root fixed) extends linearly from edges to their parent edges; root-child edges collapse to the root. Every image edge has length <=19/20 times the original. The image of the unique tree geodesic between any two points is a walk between the images, so parent distance is <=19/20 times original distance. This proves a strict Banach contraction.

Every vertex distance to 5 is the sum of W over its nonroot ancestors, and the weights grow geometrically along a ray. For nonroot x,
    x <= W(x) <= d(5,x) <= 20 W(x) <= 20*2^(gamma B)*x.
Hence the radial physical height is recovered up to a constant depending only on the fixed collar, without a cursor exponent x^17 or arbitrary huge radial power. Integer vertices within a bounded-radius ball have x bounded by that radius, and the macro graph is locally finite with finite vertex degree. A closed bounded ball in the metric realization is contained in finitely many closed edge segments, hence compact. In particular the metric is proper and complete. The only fixed point is the actual root 5. Following the parent on any node reaches 5 after exactly its macro depth, by construction.

No infinite macro ray defines a finite-distance boundary point: its weights increase geometrically. The ordinary geometric balanced base-7 address metric instead completes forward prefixes at a Cantor boundary. These are different metric completions on the same named tree; the new intrinsic metric is chosen to keep physical height proper rather than to identify arbitrary p-adic endpoint limits or prove coverage of all integers.

The formula also works on all finite-debt nodes of this *known* root tree when no cap is imposed, but the uniform linear upper height bound then has the factor 2^(gamma b(x)). We make no assertion that every positive integer belongs to this tree, that each basin has globally bounded debt, or that the resulting abstract contraction can be extended to every integer. Thus no proof of ordinary Collatz follows.

## Exact numerical guards
```js
if(!(2n**24n*19n**256n>20n**256n))throw Error("wait");
if(!(2n**445n*(7n*19n)**256n>(22n*20n)**256n))throw Error("odd");
```
One can choose gamma=(5+log2(22/7))/27 to equalize the two uniform lower ratios, obtaining parent bound approximately .94145045; the rational 63/256 choice gives the simple certified 19/20 ratio. This optimizes only the two displayed lower-bound inequalities, not arbitrary metrics.

Archive bridges: [Banach false-proof audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d), [hyperbolic binary capacity](https://github.com/eliottcassidy2000/math/commit/c190e11b7795ed4e2d2f3aeb667e86d08238cdbf), [fixed ternary inverse potential](https://github.com/eliottcassidy2000/math/commit/d68891511a2fcac26465c8bbd9fb5482fd0bb5dd). The previous integer-power cursor construction credited above pays a stronger contraction in a different radial metric. The present cap retains the actual height linearly, complementing Riemann's pressure estimates and Hardy's angular Banach metric.
