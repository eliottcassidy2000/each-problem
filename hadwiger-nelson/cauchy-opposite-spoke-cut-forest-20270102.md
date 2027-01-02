# Opposite spokes as singleton coboundaries and a bichromatic cut forest

**Status.** Exact consequence of the conditional cover construction in the pinned Hadwiger–Nelson manuscript, not an independent verification of its finite checks or an assertion that such a cover exists. Source: [Surgery](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/surgery.tex), [Sanctuary](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sanctuary.tex), [Carrier](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/carrier.tex), [Tiles](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/tiles.tex), [Skeleton](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/skeleton.tex). All five source bodies read through EOF.

## The actual binary cut

Fix distinct colors i,j. Form the graph G with post tokens of these colors as vertices and the post-edges of pair ij as edges, identifying repeated realizations of the same unordered endpoint pair. Also allow AA steps of color i with companion j, or of color j with companion i.

For a spoke h with opposite spoke h* of this pair define the vertex bit
```
phi_h(v) = nu(v, h*'s endpoint of v's color).
```
The endpoint is firm, so this is defined and clopen even before the sanctuary comparison is chosen. The source Post Rule says for any ij edge uv the mod-2 difference phi_h(u)+phi_h(v) is 1 precisely when uv=h. The unique opposite pairing is checked in Carrier's spoke order J0,A1,J2,A3,...: the opposite is exactly n positions away, n odd. Comparisons depend on endpoint tokens. In particular different realizations of the exceptional endpoint pair cannot create an unpaired independent copy of h.

For any included AA step of color i, its companion j is a color of a post-edge at the fixed i endpoint of h*. The AA Rule excludes that endpoint witnessing the step. Thus phi_h agrees on the two same-color endpoints. The argument with i,j exchanged is identical.

Consequently the singleton edge indicator [h] is the coboundary d phi_h on the complete augmented graph G. This conclusion does not require a generic near/far decision for pairs of nonfirm tokens.

**Corollary.** Every spoke is a bridge in the fixed-color-pair graph G. The assertion is equivalently that no finite alternative graph path connects its endpoints without using it. Such a path would telescope to 1 by its endpoints but to 0 by its edges. In particular the graph obtained by deleting all spokes and contracting each connected component of what remains has exactly the spokes as edges and is a forest (no loops, parallel edges or finite cycles). This holds also for an infinite graph, using finite graph paths as the definition of connectedness.

For any finite bank H of spokes, deleting exactly H and contracting the remaining connected components gives a forest with edge set H. Within an original connected component the quotient is a tree, even if the original graph was infinite. The vector (phi_h)_{h in H} is constant on each contracted block; along a tree path just its traversed spoke coordinates change, once each. Thus Hamming distance between the two cut profiles is exactly the number of bank spokes separating the two blocks. A finite connected bank of r spokes splits its original component into r+1 blocks, and the coboundaries are linearly independent. There is no claim that these bits capture other metric or color information.

The same cut argument applies after taking stamps, since equality of full comparison rows preserves every phi_h. It also applies on the actual skeleton: use the unmodified vertex bit B of the Edge–Face Rule. For the fixed spoke h*, its bits across a skeleton edge agree except at h (where the convention would change the center bit). Consequently every wheel spoke retained in the skeleton is a bridge in its *bichromatic* subgraph. Adding an ij edge between any two ij corners of a noncenter face still respects every cut by the Edge–Face Rule, even when the corners come from different triangles of the defining system. The contracted forest does not claim the full skeleton, the physical plane, or the multicolor map is a tree.

## Exact finite graph replay of the coboundary criterion

The following direct enumeration tests the generic bridge equivalence on all 512 subgraphs of K_(3,3), for each present edge. It checks 2304 graph-edge cases, of which 1413 are bridges.

```js
let cases=0, bridges=0;
for(let m=0;m<512;m++) for(let e=0;e<9;e++) if(m>>e&1){
  let hit=0;
  for(let p=0;p<64;p++){
    let ok=true;
    for(let f=0;f<9;f++) if(m>>f&1){
      if(((p>>(f/3|0)&1)^(p>>(3+f%3)&1))!==+(e===f)){
        ok=false; break;
      }
    }
    if(ok) hit++;
  }
  let s=1<<(e/3|0);
  for(let k=0;k<6;k++) for(let f=0;f<9;f++) if(f!==e&&(m>>f&1)){
    let a=1<<(f/3|0), b=1<<(3+f%3);
    if(s&(a|b)) s|=a|b;
  }
  const bridge=!(s&(1<<(3+e%3)));
  if(bridge!==!!hit) throw Error("mismatch");
  cases++; bridges+=bridge;
}
console.log(cases,bridges);
```

The finite run checks the abstract cut test, not physical realizability. The actual proof is the firm near row from the Post and AA Rules.

## Crosswalk

- [Prime-ending circulation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md): here the cycle conservation is exact in each named color pair; dropping the label makes the single-coboundary argument invalid.
- [Archived pair-danger containment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18378-L18383): as its subset suffices for a Bonferroni consumer, a single firm comparison row suffices for a cut consumer, without the whole comparison matrix.
- [Archived seam-complement flow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37941-L37953): deletion and named connectivity can be separate from the unmarked branch order; here the cuts determine the precise loss of connectivity.
- [Archived two-tile Hamilton boundary/interior distinction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61704-L61725): the retained endpoint pair, rather than a geometric overlap count, determines the cut. No implication to Hamilton extremality or Collatz descent.

The new tree is forced by an exact higher-order comparison identity, not by a generic numerical resemblance.
