# Clock-preserving hyperbolic carrier of the whole known Collatz basin

This supplements [the 3+1 raw shortcut grammar](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8) and [Hadamard's fixed-ratio upper-half-plane carrier](https://github.com/eliottcassidy2000/each-problem/commit/80e251abb79986ee61a604e99d6c65df2ceb24ad), in answer to the request connecting Banach contractions and hyperbolic heptagons. Unlike the former graph-cover construction and the latter fixed-generation embedding, this preserves the actual raw shortcut length at every vertex and includes all the isolated terminal rays.

## Four guarded intervals and the raw boundary

Use the known positive shortcut basin attached to 4, with actual edges D(y)=2y and, where legal, B(y)=(2y−1)/3. At each 3-unit y the four prefix-free exits are D^6 and the three exits D^a B with 2^a y=2 mod3, a=0,...,5. Exactly one of the three B exits is a multiple of three and then has only a doubling ray. The length multiset is {6,2,4,6} or {6,1,3,5}; this follows by checking the six unit classes mod9, and the source grammar already proves exhaustiveness and injectivity.

Fix lambda=1/2 or 4/7. Scale root interval [0,1] by raw depth: a marked macro vertex at depth n has interval width lambda^n. Within it, order the four exits by lexicographic literal D-before-B words; assign intervals of relative widths lambda^l for exit length l, with left-end, internal and right-end guards of at least delta times parent width. The maximum sum of relative widths across six unit classes is 43/64 at lambda=1/2 and 100444/117649 at lambda=4/7. Thus delta=1/16 and delta=1/40, respectively, permit five guards. On a terminal hair use nested centered intervals of successive width lambda. Every infinite path has a unique limit. In the dyadic chart the root's ordered children, 256,85,21,5, receive intervals [4,5]/64,[9,10]/64,[14,18]/64,[22,38]/64 respectively. The terminal ray 21→42→84→… therefore lands exactly at 1/4.

For distinct endpoints x,x', let ell be their last common **raw** depth and m their last common completed macro depth. Then m<=ell<=m+5, and distinct first completed exits have a gap of at least delta lambda^m. It follows that
```
delta lambda^ell <= |x-x'| <= lambda^(-5) lambda^ell.
```
Thus the entire boundary, not just the ternary Cantor core, embeds bi-Lipschitzly into the real boundary of H² in the raw visual metric lambda^ell. The dimension bounds in the pinned source transfer to this real set unchanged. All terminal rays remain isolated endpoints, and no additional endpoints are claimed.

## Extend to EVERY raw vertex, not merely the marked macro vertices

If v is an intermediate raw vertex before one of the next four exits completes, take I_v to be the convex hull of the child intervals of that last macro vertex whose exit words extend the prefix ending at v. This group is nonempty. It is contiguous in lex order, so its hull is disjoint with a positive guard from every incompatible prefix hull. For a completed macro vertex use its assigned interval, and for a vertex of a terminal ray use its centered interval. The intervals are nested along every raw edge. A vertex at depth n has a hull lying in its last completed macro interval, of width <=lambda^(n−5); a terminal vertex has width lambda^n.

Put z_v=midpoint(I_v)+i eta lambda^n in the upper half-plane, eta=delta/2, and let v,w have depths n,n', common raw ancestor depth ell, and tree distance D=n+n'−2ell. If they are incomparable, their prefix hulls are separated by at least delta lambda^m, where m is their last common macro depth. Moreover all descendant midpoints lie in I at depth m. The half-plane formula
```
cosh d_H(z_v,z_w) = ((x_v−x_w)^2 + y_v^2 + y_w^2)/(2 y_v y_w)
```
therefore gives
```
cosh d_H >= [delta^2/(2eta^2)] lambda^(-(n+n'−2m))
             >= cosh(D log(1/lambda)).
```
For comparable vertices the same lower bound follows directly from the log-height difference D log(1/lambda). In either case the upper numerator is at most (1+2eta²)lambda^(2m) where m is the last completed macro depth of the common ancestor (if it is terminal, simply take m=ell). Since ell−m<=5, and arcosh X<=log(2X), we obtain the all-vertex estimate
```
D log(1/lambda) <= d_H(z_v,z_w)
 <= D log(1/lambda)+10 log(1/lambda)+log(eta^(-2)+2).
```
The constant is independent of the integer labels and depths. In particular, each edge of the original pruned binary reverse tree, including those inside a six-doubling block and those on a hair, now has uniformly bounded hyperbolic length. Incomparable vertices remain separated and comparable distinct vertices have different heights.

## From the actual H² points to regular heptagons

Assign a containing {7,3} tile to every point. Moving to tile centers changes all distances by at most 2R, where R is the circumradius of its regular heptagon. Every raw edge then has a bounded-length dual-graph route: local finiteness and tile transitivity bound the number of tiles intersecting a ball of the fixed edge-length radius. If distinct vertices must be assigned distinct tiles, run the same construction with lambda replaced by lambda^K for a fixed positive integer K with K log(1/lambda)>2R. All guards remain valid (the four widths decrease), and the lower metric bound separates any pair of distinct vertices by more than the diameter of a tile. This modified choice realizes the visual metric at lambda^K, not at lambda.

The result is an explicit metric carrier with controlled distortion, not equality with the dual graph adjacency, mutually disjoint routing, or a finite quotient. The affine similarities contracting intervals extend to hyperbolic isometries by changing both horizontal and vertical coordinates. They do not make the arithmetic forward parent a Banach contraction on ambient H². The previously constructed proper intrinsic metric gives a distinguished contraction only on the known basin. This carrier does not assert any relation between hyperbolic depth and physical integer size, finite debt on unknown components, or Collatz convergence.

## Archive links

- [Hyperbolic binary capacity](https://github.com/eliottcassidy2000/math/commit/c190e11b7795ed4e2d2f3aeb667e86d08238cdbf) separates a geometric drawing from actual tree metric fidelity.
- [Weighted ternary potential](https://github.com/eliottcassidy2000/math/commit/d68891511a2fcac26465c8bbd9fb5482fd0bb5dd) keeps physical legal inverse exponents, rather than consecutive abstract generations.
- [Torus forest pentagon](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-forest-pentagon.md) suppresses named connector paths; here the suppressed intermediates are recovered in the metric carrier.
