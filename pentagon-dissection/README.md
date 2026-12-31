# A pentagon, an arithmetic tree, and reflected heptagons

**Thirteen strokes are necessary and sufficient for this fixed polygonal core and these four placements.** Keeping the bends and the T-junction gives a 15-vertex tree. Each edge can be made both a genuine odd Collatz step and a side crossing of an ideal hyperbolic heptagon. The matching is of marked trees, not of shapes or lengths. There is an infinite extension, even with arbitrarily long uphill runs if one allows subdivisions. This does **not** assert that every integer reaches 1.

![A single tile, the 15 labels with their halving exponents, and the corresponding ideal heptagons in the disk](one-tree-three-realizations.svg)

**How to read the picture.** The teal component is the root. Contract the eleven solid components but keep the four orange points. In the middle, move left: 17 → 13 → 5 → 1 uses exponents 2,3,4 since 52 = 4·13, 40 = 8·5, 16 = 16·1. In the disk start at the center and cross the reflected sides numbered 5,2,6 in that order to reach the cell for 17. The outer cells are small in the disk drawing, not in the hyperbolic metric. Gray denotes cells outside this finite selection.

## 1. Closed pieces, not connected interiors

Credit: [Cinna Davis's animation](https://x.com/1337isnot1337/status/2138395666435190946) and the [Davis / OpenAI Codex construction archive](https://github.com/1337isnot1337/pentagon-dissection/tree/07c81cb6766727b7646cdd8455f4b54f67afec15). This is an independent exact reconstruction guided by those materials, not a claim to have recovered the animator's triangulation. In particular this is **not** the 182-cut layout with wires added. Wires alone cannot kill pre-existing planar holes: subdivide at contacts; the relative complex has no new 2-cells, so inclusion is injective on first homology.

[Certificate 1: all coordinates and the exact planar check](contractible-four-sets-exact-reconstruction.py). Write z = exp(2πi/5), t = z + 1/z. The four placements are the identity, conjugation, rotation by 144° about tz/4, and that rotation followed by conjugation. The outer vertices are the fifth roots of unity. The list of 294 closed convex polygons defines K; the tile is K plus 13 closed line segments. The allowed overlaps are common boundary points, not interiors. These are not Jordan disks.

To find the example, I overlaid supporting lines from older prototypes and their placements and inverse placements, selected faces subject to cancellation of directed edges, and merged cells. Neither floating-point search nor matching video pixels is a proof step. The exact check sums the four oriented boundaries on each subdivided line interval. Winding numbers give coverage with multiplicity one off the edges and zero outside. Closedness supplies the edges. The strokes are on physical boundaries in every placement.

| Complex | vertices | edges | faces | components | Euler characteristic |
|---|---:|---:|---:|---:|---:|
| K | 619 | 902 | 294 | 11 | 11 |
| K with connectors | 624 | 917 | 294 | 1 | 1 |

Triangulate. As long as a triangle remains, a generic ray exiting the union of remaining triangles finds a free edge. Collapse that triangle to the two other sides, retaining any external wires. This ends at a connected graph of Euler characteristic 1, hence a tree. All four copies are contractible.

## 2. Why twelve strokes cannot suffice here

[Certificate 2: admissible lines, bridges and labels](thirteen-lines-and-seven-ports.py). Fix K and its placements g. Allow a repair by arbitrary finitely many straight segments, transported identically with each copy, with intersections only on common boundaries. Write B for the physical seam network of the four cores, including the rim, excluding artificial internal cell edges. Every added point outside K must lie in the intersection of all four inverse images of B: in each placement, it could not belong to the interior of another core.

Every positive-length piece of this intersection lies on a common supporting line in all four lists, since the lists are finite. Isolated points cannot connect components. Intersect intervals on each line, check for transverse crossings, subdivide at contacts, discard portions in the core and identify each core component to a terminal. Test connectivity of the **eleven terminals**, not of every auxiliary vertex.

* There are 139 available elementary edges in this subdivision. Deleting any one of 29 particular edges disconnects terminals. Each such edge must be covered: leaving an interior gap has the same effect as deleting the edge. Partial strokes ending inside an edge do not create a new route.
* Those 29 edges use **13 distinct lines**. One straight stroke cannot cover positive length on two different lines. The exhibited strokes attain the bound.
* At equality only those lines can be used. The 50 elementary edges on them have 30 indispensable edges, precisely the 30 elementary edges used by the example. These already connect all terminals. Thus the reduced network is forced up to redundant additions. These are subdivision counts, not the 15 net new edges in the coarser Euler count.

This is **not** an optimization over all cores or all placements. It matters that a single stroke can run through a junction: 13 strokes need not be 13 graph edges.

## 3. The marked tree and its infinite extension

Contract each K component to one vertex. Remove unmarked degree-two subdivisions, keeping stroke ends. Three bends (13, 53, 341) and a T-junction (85) remain outside the core. The tree has 8 leaves, four vertices of degree two, two of degree three and one of degree six. It is a quotient, not the much larger spine after an arbitrary triangulation collapse. The checker identifies the components by representative polygon indices.

Let S(x) = (3x+1)/2^e on positive odd integers, e = v₂(3x+1), with 1 absorbed. For x → y assign the undirected edge the side number j = (7−4e) mod 7 = 3e mod 7, the residue of the [7/4 credit](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d). Here are the verified labels, in the format **child (e, j)**.

| Parent | Children |
|---:|---|
| 1 | 5 (4,5), 85 (8,3), 341 (10,2), 5461 (14,0), 21845 (16,6), 349525 (20,4) |
| 5 | 13 (3,2), 53 (5,1) |
| 13 | 17 (2,6) |
| 53 | 2261 (7,0) |
| 85 | 113 (2,6), 1813 (6,4) |
| 341 | 3637 (5,1) |
| 5461 | 29125 (4,5) |

All labels are odd and prime to 3. Incident sides are distinct. With this root, the largest label is as small as possible among injective single-step labelings by odd 3-units: the six children of 1 require even e ≥ 4, excluding multiples of 6, so the sixth needs e ≥ 20.

**One step per edge.** At each unused side j of y, take the least e ≥ 2 with 3e ≡ j mod 7, 2^e y ≡ 4 or 7 mod 9 and x = (2^e y−1)/3 > y. There is an e in [2,15] satisfying the side and the required parity modulo 2 for integrality. Adding 14 multiplies the mod-9 value by 4, so at most one choice fails the unit test. Replace the loop (1,2) by (1,16). Thus e ≤ 29. This is sharp under the rule: at 17, side 3 is free, e = 15 gives 1 mod 9 and e = 29 works. Larger children and unique forward images exclude collisions. Fill all unused sides recursively: seven children at 1, six elsewhere.

**Hyperbolic realization.** Start with a regular ideal heptagon in the Poincaré disk. Carry the labels by reflection. The seven open outer half-planes are disjoint. Reflection across one side sends every other outer half-plane inside its own. Thus a nonbacktracking word enters successive nested half-planes. Distinct branches have disjoint interiors and no shared sides; ideal endpoints are not points of the plane. The parent and child share exactly the crossed side. Both rooted graphs therefore have precisely the finite words on seven letters without adjacent equal letters, with deletion of the final letter as parent. This is the side-dual of the ideal reflection tessellation, **not** the cyclic dual of a finite-angle {7,3} tiling. Compare the [finite-angle sector construction](https://github.com/eliottcassidy2000/each-problem/commit/e868d4abb1694ba7ced3d667cc3662c5306cd8b8).

## 4. Two genuine Banach maps

A triangle fold fixes an edge, so cannot be a strict contraction for any metric separating those points. After the folds let r be the retraction to the embedded spine Γ with intrinsic length d. On the full tile put D(p,q) = max(|p−q|, d(rp,rq)). This is a compatible complete metric by continuity and compactness, and restricts to d on Γ. On a rooted metric tree, moving each point halfway along its root geodesic is 1/2-Lipschitz: the retained common prefix is at least half the old common prefix. Composing that map with r gives a genuine 1/2 contraction of the entire tile.

On the arithmetic tree give edge x → y length x. A non-root edge maps to length y or to zero. For e ≥ 3, y/x < 1/2. For e = 2, y ≡ 1 mod 3; after 1, the first possible odd y is 7, but that would give x = 9, excluded. Hence y ≥ 13 and y/x = 3y/(4y−1) ≤ 13/17. Equality occurs at 17 → 13. Summing on paths proves the sharp **13/17** contraction. Distance to the root lies between x and 17x/4 for x ≠ 1. The weighted vertex space is proper and complete. No first-hit depth enters the weights.

## 5. Arbitrarily long uphill runs, still with a local weight

Here is a second extension of the **same finite tree**. On each unused side j of a macro vertex y one may prescribe *any* k ≥ 0 consecutive uphill steps before the final drop in forward time. This subdivides a reflection edge into k+1 actual odd steps. Only after suppressing the added subdivisions is the side-labeled tree the same as above.

Put r(x) = v₂(x+1)−1. Choose a sufficiently large e ≥ 4+2r(y)+k, different from previously used child exponents at y, satisfying

    3(e+k) ≡ j (mod 7),
    2^e y ≡ −2 + c·3^(k+1) (mod 3^(k+2)),   c ≡ 2^(1−k) (mod 3).

The second condition specifies one exponent class modulo 2·3^(k+1): 2 generates the units since v₃(4^(3^a)−1) = a+1 by binomial expansion. CRT with 7 gives arbitrarily large choices. Set

    u = (2^e y−1)/3,      x = 2^k (u+1)/3^k − 1.

Then u ≡ 1 mod 4, v₃(u+1) = k, x ≡ 1 mod 3 and r(x) = k. On e = 1 steps S(v)+1 = 3(v+1)/2. Hence x climbs for exactly k steps to u, then drops to y. All intermediate labels are odd 3-units. The net voltage is 7(k+1)−4(k+e), as required. Each new path starts in reverse with a distinct new child u of y. Unique forward images and first hitting of 1 prevent collisions between branches. Only macro endpoints get further children.

For the **individual steps**, not just the macro map, put W(1) = 0, W(v) = v when r(v) = 0 and v ≠ 1, and otherwise

    W(v) = (v+1)(51/26)^r(v).

An uphill step decreases r by one, so W(Sv)/W(v) ≤ (3/2)/(51/26) = 13/17. At the final drop u ≥ 5·4^r(y) y and W(y) ≤ 2y·2^r(y), which more than suffices. On the original finite edges W(v) = v away from 1. Thus the path metric with child-edge lengths W(v) is proper, complete and again sharp at 13/17. Arbitrarily long rises are allowed, at the price of specially chosen drops.

## 6. Exactly where the 7/4 weight fails

There is an exact test valid on **all** odd starts v > 1, including those outside the construction. Set Q = 3/2^(7/4), H(1) = 0 and H(v) = (v+1)·2^(3r(v)/4) otherwise. For y = S(v),

    H(y) ≤ Q H(v)   iff   y = 1, or e = 1, or 4e > 7 + 3r(y).

Uphill motion gives equality. For a drop with y > 1, r(v) = 0, so the condition is 2^e ≥ A + (A−2)/y with A = 2^((7+3r(y))/4). The integer e must strictly exceed the exponent of A. The next available power of two is at least 2^(1/4) A, sufficient for y ≥ 7 since 2^(1/4) > 8/7. For y = 5 substitute directly; y = 3 is impossible.

Both extensions pass this test. Edge lengths H(v) give radial distance ≤ (v+1)^(7/4)/(1−Q), using just the integer and its trailing ones. But **41 → 31** has e = 2 and r(31) = 4, and fails even though 41 eventually reaches 1. A failed test is not a counterexample to Collatz. A global argument would have to allow compensation across successive drops, rather than assuming the inequality at each one.

## Replay

Place the three Python files together. Python 3.10+, assertions on, no third-party libraries or network:

    python3 thirteen-lines-and-seven-ports.py
    python3 heptagon-rise-replay.py

The first also runs the planar certificate. The [second](heptagon-rise-replay.py) checks 1,169 single-step choices, 546 variable lifts (1,911 physical steps), and the local test on 199,999 odd inputs via integer fourth powers. The universal arguments are above; these finite replays are cross-checks.
