# Transfer 545 — exact Paley7-to-Golay gluing, eight complements and the marked octad trio

Source [KPS S101](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584) proposes a literal tripling bridge from tournament to exceptional codes and lattices. The actual bridge is not a direct sum. We instantiate the known [Turyn construction](https://www.math.rwth-aachen.de/~Gabriele.Nebe/papers/Turyn.pdf) on the [Paley7 code of transfer 538](https://github.com/eliottcassidy2000/each-problem/commit/2e999b1e2a6e75bffebb7eb7787d99af3a39d3ac), prove the exact number of compatible gluing partners, and derive a marked octad inventory. Turyn construction itself is classical, not a novelty claim.

Let C be the extended binary adjacency image of Paley7, a Type II [8,4,4] code. Choose any coordinate relabeling D of C, and form
\[
T(C,D)=\{(a+x,b+x,a+b+x):a,b\in C,\ x\in D\}.
\]
This length-24 map is injective because the sum of the three blocks is x, so dimension 12. Every word has weight divisible by4: weight addition mod4 obeys wt(u+v)=wt u+wt v−2u·v; the three mixed-dot contributions sum to zero mod2 and the original codewords have weight divisible by4. Thus this is a Type II self-dual code.

**Exact compatibility criterion:** minimum distance eight iff C∩D={0,1}. If a common nonzero word of weight four exists, a=b=x gives (0,0,x) of weight four. Conversely if x outside C, all three blocks lie in the same nonzero even coset of C, so each has weight at least two, total at least six, and doubly-evenness raises it to at least eight. If x=0 or1 all blocks are in C. A nonzero total below eight would require just one weight-four block, but their sum is x, impossible. The words (1,0,0) etc have weight eight. Hence exactly distance eight. From C∩D's dimension alone one can therefore determine whether the classical Golay gluing succeeds.

## Eight compatible labels, not an arbitrary stack of three copies

Let E denote the even-weight subspace of F₂^8 and e=1. The quotient V=E/<e> has dimension6, with nondegenerate bilinear dot pairing and quadratic q([z])=wt(z)/2 mod2. The quadratic form is well-defined since complement changes wt to 8−wt. Each Type II code gives a maximal totally singular 3-space W=C/<e>. All such singular spaces correspond to coordinate relabelings of C: choose a basis of a length-eight self-dual doubly-even code consisting of e and three other words. The eight coordinate columns of the three other rows must be all distinct, because coincident columns would give a dual word of weight two. Thus the code is literally evaluations of affine functions on F₂³, the extended Hamming code.

An explicit complementary singular 3-space W' is supplied by the coordinate permutation below. Then V=W⊕W' is hyperbolic, with q on a mixed pair equal to the nondegenerate pairing between them. Any singular complement of W is a graph of a linear map W'→W. Its singularity is exactly the requirement that the associated bilinear form on W' be alternating, which has 3 free binary upper-triangle coordinates. Exactly 2³=8 complements occur. More generally, for intersection dimension k, choose the k-subspace K≤W and pass to K^⊥/K of hyperbolic rank 3−k. The complement count is
\[
{3\brack k}_2\,2^{(3-k)(2-k)/2}.
\]
The four counts for k=0,1,2,3 are 8,14,7,1. Thus there are 30 labeled Hamming code subspaces and exactly eight compatible with the chosen Paley7 copy; the other 22 yield distance four under the same gluing. These are counts of codes relative to the fixed coordinate marking, not permutation-isomorphism classes of the resulting Golay codes.

Explicit replay with the eight coordinates encoded as bits of an integer:
```
{
  "A": [
    0,
    29,
    39,
    58,
    78,
    83,
    105,
    116,
    139,
    150,
    172,
    177,
    197,
    216,
    226,
    255
  ],
  "B": [
    0,
    27,
    45,
    54,
    71,
    92,
    106,
    113,
    142,
    149,
    163,
    184,
    201,
    210,
    228,
    255
  ],
  "perm": [
    0,
    1,
    2,
    3,
    5,
    6,
    7,
    4
  ],
  "hist": {
    "2": 8,
    "4": 14,
    "8": 7,
    "16": 1
  },
  "num": 30,
  "W": {
    "0": 1,
    "8": 759,
    "12": 2576,
    "16": 759,
    "24": 1
  },
  "oct": {
    "0,4,4": 28,
    "4,2,2": 224,
    "8,0,0": 1,
    "4,0,4": 28,
    "2,4,2": 224,
    "4,4,0": 28,
    "2,2,4": 224,
    "0,8,0": 1,
    "0,0,8": 1
  }
}
```
The exhaustive permutation calculation visits 8! relabelings, discards duplicate code subspaces, and the intersection sizes 2,4,8,16 have counts 8,14,7,1 as derived geometrically. The displayed partner permutation can be applied to every word of C to recover D. Enumeration of the 4096 triples a,b,x gives the familiar length-24 Golay weight distribution, with no reliance on the uniqueness theorem for Golay.

## The physical trio of octads

For each compatible pair, retain the three blocks as actual marked coordinate sets. In the constructed distance-eight code, every block's all-one vector alone is an octad. All other octads have block-weight types (4,4,0) or (4,2,2) up to order, with the exact count of each named type 28 and 224 respectively. Indeed for x=0 or1 all three blocks lie in C, and for a specified zero block there are 14 choices of a weight-four block for each x; the third block is determined and weight four. The single-block type has exactly one word for each block. For x outside C there are 14 choices of x in D. Every nonzero even coset of C contains four weight-two words: the 28 weight-two words split evenly across seven cosets, because within the affine coordinate model a pair's unordered direction is its nonzero linear offset, and each offset gives four disjoint pairs. Given a named weight-four block, choose weight-two words independently in the other two blocks (4² choices); the first is then determined by their sum with x, stays outside C, and must have weight four since total is divisible by4 and its weight can only be 2,4,6. Hence 14·16=224. Total 3+3·28+3·224=759.

This is a concrete 24-site marked block-gluing law, connecting the Paley7 Hamming code to a Golay octad trio. The lattice counterpart is *not* a direct sum of three E8 lattices: Construction A L=(1/√2){z∈Z²⁴:z mod2∈T(C,D)} is even unimodular but has 48 norm-two roots, the ±√2 coordinate vectors, since the code has no weight-four words. In contrast Construction A of C⊕C⊕C has 48+16·42=720 roots. Neither direct sum nor this Construction A lattice is the rootless Leech lattice; a further neighbor/gluing operation is needed. A shared dimension 24 or generator 3 is not a theorem of exceptional-object equivalence.

Three archive lenses: [two-sheeted cover](https://github.com/eliottcassidy2000/math/commit/8b9a25d8bd976c7c2c67283d4a65e432b7c277a4) suggests retaining the actual glue; [character-chain near-dilation corrections](https://github.com/eliottcassidy2000/math/commit/24781e13b770f1e5882eb218e0c39d54f36b9710) separate independent coordinates from tied phases; [42 pair-box ownership](https://github.com/eliottcassidy2000/math/commit/c7a74b3238b9a026923afb72b90627ec046ddb40) motivates classifying compatible choices rather than just their dimensions. Riemann's [intrinsic E7 corona](https://github.com/eliottcassidy2000/each-problem/commit/a98e7a123d1e114f37133c84227e41020417c7b5) also distinguishes an actual lattice root system from its surrounding ambient dimension. The next question: does the marked trio from the Paley23 adjacency code admit a direct block decomposition into such Paley7 partners, with the actual coordinate map? No forbidden-H/Leech/Moonshine implication is claimed.
