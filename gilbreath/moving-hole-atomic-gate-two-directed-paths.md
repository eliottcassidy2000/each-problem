# Exactly what a smallest moving-hole gate certificate looks like

The [span-498 five-site certificates](https://github.com/eliottcassidy2000/math/blob/480bf11567550936ce14e4bbd58057d0920d31a2/research/gilbreath_span_498_five_site_triple_gate_certificate_20261215.md) represent two general equality cases. One has a directed cycle; the other has two directed paths. Neither the span nor the residue moduli enter the proof.

Freeze everything except k≥3 changed coordinates, and use only the old/new choice at each. Suppose the endpoints have exactly one hole each, at different sites h0 and h1. A certificate is a fixed subset of sites witnessing at least two holes at every nonempty proper mixture. **Every certificate has at least k+2 sites.** Those of size k+2 are precisely the following:
- Include both endpoint holes. The old hole h0 gains exactly one owner b and the new hole h1 loses exactly one owner a.
- The other k sites each have one old owner i and one new owner j, and record directed edges i→j among the changed coordinates.
- If a=b, these edges are a directed spanning cycle. If a≠b, they are two internally vertex-disjoint directed paths b→a whose union spans the coordinates (one path may be the direct edge).

An owner here is any coordinate covering the given site at the indicated endpoint. If a frozen or unchanged choice covers a site, it can never contribute. Any common owner is likewise irrelevant. After dropping such sites, a site with old owners A and new owners B is uncovered exactly for switches S satisfying A⊆S and S∩B=∅. This description allows arbitrary overlapping endpoint covers; unique owners are a *conclusion* at equality, not an assumption.

## Extremal layer proof

For the k singleton mixtures, the required total witness count is 2k. A non-endpoint site contributes at most once, because it has at least one old owner. The old hole contributes k−|B(h0)|≤k−1; the new hole contributes at most one. For co-singletons the roles reverse. With both endpoint holes, at least k other sites are required. With neither, at least 2k sites are required. With only the old hole, use the co-singletons: it contributes at most one, so ≥2k−1 other sites are required. With only the new hole, use singletons instead. Since k≥3, equality requires both holes. Saturating both layer counts then forces singleton nonempty owner sets for all k remaining sites and the indicated singleton owners for the two holes.

Let e(S) count arrows leaving S. With the two endpoint holes included, the two-hole condition is exactly
```
e(S) ≥ 1 + [b ∈ S] − [a ∈ S]   (∅ ≠ S ≠ all).
```
If a=b, singleton and co-singleton cuts force every in- and outdegree to be one. The proper-cycle cut excludes a second cycle. If a≠b, the same cuts force outdegrees 2 at b, 0 at a, 1 elsewhere and indegrees 2 at a, 0 at b, 1 elsewhere. Thus the edges split into two internally disjoint b→a paths and possibly directed cycles. A cycle would itself have a forbidden zero outgoing cut. Conversely, two spanning paths give two outgoing edges when b is inside and a outside, and at least one when both are inside or both outside a nontrivial S. The remaining case needs zero. A spanning cycle satisfies the a=b inequality.

For comparison, if both endpoints have the *same* hole, it is uncovered at every mixture, so a certificate has at least k+1 sites. At that size it consists of the fixed hole and a directed spanning cycle: use the same singleton and co-singleton counts. Any witness set omitting the fixed hole needs at least 2k sites.

## Consequence for the finite residue model

For k=3, the second equality shape is one direct arrow and one two-step path. It explains why the 90 noncycle bridges do not require a strongly connected owner graph. A four-rewrite moving-hole certificate must have at least six sites. At equality one can search only for a four-cycle or a two-path shape, indexed by the two endpoint owners, rather than arbitrary six-site subfamilies. This classifies *witnesses of minimal possible size*, not every atomic move, the size of the four-rewrite component, or any actual prime occurrence.
