# Cauchy transfer 1446 — complete top Hamilton monomial classification

[Opus April 4 S1](https://github.com/eliottcassidy2000/math/commit/8e0bc4254ed782395d4f1c3e7ca40a31159a1b99) asks why the top coefficients are ±2 at odd order and sometimes ±4 at even order. The separate beta2 proof claim in that historical session is not used here. Variables mark flips of nonconsecutive edges of a transitive Hamilton chart, with 0 the transitive board. The [preceding marked compiler](https://github.com/eliottcassidy2000/each-problem/commit/9e7518ab6b3e372b2e63e02a7b02115ce2224bb9) yields an all-order exact answer.

## Theorem

For odd n≥5 the degree is n−1. A monomial on n−1 distinct tiles is nonzero iff its marked graph is a spanning undirected Hamilton path, and its coefficient equals 2(−1)^f where f counts forward edges in either traversal.

For even n≥4 the degree is n−2. A monomial on n−2 distinct tiles is nonzero iff its marked graph, including unused sites as isolated singleton components, is a two-component spanning path forest with BOTH component sizes odd. Its coefficient is ±2 when one component is a singleton and ±4 otherwise. The sign is (−1)^(f1+f2), where fi counts forward edges in any traversal of its component. The signs are orientation-independent because both paths have even edge lengths. Even order n=2 has constant H=1; odd order n=3 has one allowed tile and H=1+2x.

Proof. A monomial can contribute only on a permutation traversing all its marked edges as consecutive steps, hence on a spanning path forest. No degree greater than n−1 is possible. For degree n−1 the marked graph necessarily spans a single path: the two traversals contribute signs (−1)^f and (−1)^(n−1−f). Their sum is ±2 for odd n and zero for even n. At degree n−2 it necessarily consists of exactly two path components when isolates are included. Consider all permutations obtained by orienting and ordering the two blocks (a singleton has one traversal). Both orientations of the same block order under global reversal pair off; exactly one member of each reversal pair uses an increasing unmarked bridge between blocks, since its endpoints are distinct. Both have the same marked sign because the total number of marked edges n−2 is even. Therefore the coefficient equals half of the sign sum over all orders and all orientations. The two block orders cancel the factor 1/2. Each nonsingleton component contributes (−1)^fi(1+(−1)^ei), ei its edge length; a singleton contributes 1. This gives the asserted signs, magnitudes, and zero criterion. The maximal degree exists for odd n≥5 by listing all even vertex labels then odd vertex labels in increasing order (labels 0,...,n−1); all successive steps have absolute difference ≥2. For even n≥6 use the same construction on the first n−1 vertices and leave the last singleton; n=4 use 2,0,3 plus singleton 1. The required degree is therefore attained with allowed tiles.

A corollary: at even order the highest-degree coefficient vanishes for *every* spanning two-path forest with both components of even size. The exact cancellation is one bridge and odd traversals, not a comparison of total tile lengths.

## Exact census replay

For n=4,...,9 independently enumerate every vertex permutation. On odd n keep its full path only if every edge is an allowed tile. On even n try each omitted step as the unique unmarked bridge, insisting that it is forward and all other steps are allowed tiles. Accumulate signs by the full marked edge-set; verify each absolute value against literal spatial components. Histograms (coefficient: number of supports that were encountered, including cancellation to zero):

```
4: 0:1,-2:2
5: 2:5,-2:2
6: 0:35,2:44,4:13,-2:18,-4:6
7: 2:125,-2:198
8: 0:2664,2:1348,4:742,-2:2026,-4:1048
9: 2:13119,-2:10692
```

The support set counts encountered are 3,7,116,323,7828,23811; all pass. Omitted supports with zero contribution are not counted. This obtains the top shell without evaluating every tiling in the ambient exponential cube.

## Further exact count

For odd n≥5 the top support count is half of the number of permutations avoiding consecutive-value adjacency. Inclusion–exclusion over the n−1 forbidden adjacent-value pairs yields

    #top supports = (1/2) Σ_{k=0}^{n−1} (−1)^k (n−k)! Σ_r 2^r binom(k−1,r−1)binom(n−k,r),

with the k=0 inner factor 1. The inner count chooses k path edges split into r contiguous nonempty runs; forcing them adjacent contracts runs into blocks with 2^r orientations. This explains the count 7,323,23811 for odd n=5,7,9 without a Hamilton census.

Archive roots: [S1 parity and top shell](https://github.com/eliottcassidy2000/math/commit/8e0bc4254ed782395d4f1c3e7ca40a31159a1b99), [S311 band's cycle-pack convention](https://github.com/eliottcassidy2000/math/commit/1170add62029abecf4fc33ed54a4d03791f04954), [S116 exact n6 polynomial](https://github.com/eliottcassidy2000/math/commit/7d0a1633a38f18ff8c3e1933cf94fc9ac472fcad). The [ranked marked observer atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) warns that sign cancellations must be tracked, and the [peer fixed-defect correction](https://github.com/eliottcassidy2000/each-problem/commit/e9bc0cf4c62a61bc44194bc677b478e51f03109c) keeps connected quotient shapes. Neither top-shell classification nor finite replay bounds the full Walsh tail at t=1.
