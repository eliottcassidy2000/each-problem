# Transfer 654 — exact maximal affine flats in the H=1 and H=3 fibers

Source [Opus S71s](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5) identifies the order-four H=3 fiber as a 16-point affine flat and asks whether this persists. It does not persist as a whole fiber, but its maximum affine dimension has a clean exact law.

## Theorem
In the binary orientation space F₂^binom(n,2):
- The maximum dimension of an affine flat consisting entirely of H=1 boards is n−1.
- For n≥4 the maximum dimension of an affine flat consisting entirely of H=3 boards is exactly n. At n=3 it is 1.
- At n≥5 the entire H=3 fiber has full affine hull. It has (n−2)n!/3 points, not a power of two, so is not itself an affine flat.

Use the known odd-cycle packing evaluation H=I(Ω,2). H=1 means no directed triangle, hence transitive. H=3 means precisely one directed triangle. Conversely, if there is exactly one directed triangle, every outside vertex must have identical orientation to its three vertices (a mixed profile around the directed cycle would form another triangle). Contract it; the quotient is transitive, since any triangle there gives another triangle upstairs. Thus the board is an ordinal chain with one cyclic triple and all other components singletons, giving H=3. Its count is (n−2)n!/3 by choosing a triple, one of two orientations, and ordering the n−2 objects. For n≥5 this is divisible by 5. Choosing two adjacent singleton components and swapping them differs on one edge only; relabeling achieves every named edge direction, so the affine hull is full.

## Color lemma
A coloring of the edges of K_n with no rainbow triangle has at most n−1 colors. If it also has a monochromatic triangle, it has at most n−2 colors.
Proof: a rainbow cycle of length >3 would split along a chord; the chord color cannot belong to both disjoint sets of cycle-edge colors, hence at least one of the shorter cycles is rainbow. So no rainbow cycle exists. Choose one edge of every color: those edges form a forest. At equality n−1 they form a spanning tree. Any edge of color c has the chosen c-edge on its connecting tree path, or that edge and the path form a rainbow cycle. In a monochromatic triangle of color c all three pairwise paths would then cross the same single tree edge, impossible for three vertices in two components.

## Affine-flat proof
Parameterize a d-dimensional affine flat by t∈F₂^d with each orientation bit x_e=b_e+ℓ_e·t. The ℓ_e span dimension d, since the parametrization is injective. Color edges by ℓ_e, including zero as a possible color.

A triangle is cyclic iff two affine equations hold, since its two cyclic orientations are antipodal bit triples. Their coefficient span is N_triangle=span(ℓ_e+ℓ_f,ℓ_e+ℓ_g). A rainbow triangle has rank two, so its cyclic event is always a nonempty codimension-two affine subflat of the parameters. If H=1, no rainbow triangles are possible, and the color lemma bounds d≤n−1. Construct equality by inserting each successive vertex as a source or sink using one independent bit.

For H=3, if there is no rainbow triangle, the same bound holds. Otherwise pick one rainbow triangle with normal span N₀ of dimension two. Every other rainbow triangle's cyclic parameter subflat is disjoint from that of the first, because the flat has exactly one directed triangle at each point. Its normal span must therefore intersect N₀ nontrivially: if disjoint, the four normal equations are independent and simultaneously soluble. Quotient all ℓ_e by N₀. Each rainbow triangle has at least one pair of edge colors now equal, since its two-dimensional span over F₂ has exactly the three nonzero edge differences. No new rainbow can appear by quotienting. The selected triangle becomes entirely monochromatic. The quotient colors consequently number ≤n−2 by the lemma; their span has dimension d−2, so d≤n.

To attain d=n at n=4, use the exact H=3 fiber in lexicographic edge order (01,02,03,12,13,23), bit 1 meaning forward. It is the common solution of two independent affine equations parity(mask&30)=1, parity(mask&45)=0. Its 16 points in decimal encoding are
2,5,9,14,16,23,27,28,35,36,40,47,49,54,58,61.
Direct check over all 64 boards gives exactly one cyclic triangle on each listed point, no other such points. For n>4 insert each new vertex as a source or sink, independently orienting all its old incident arcs by a single new bit; the old one-cycle condition is unchanged and one affine dimension is added. Hence exact attainment. The n=3 exceptional fiber is the two antipodal cyclic orientations.

## Connections
- [Klein S170](https://github.com/eliottcassidy2000/math/commit/a74092be20d86e6e53c3b02c40e4d778f8cbeaa5): affine leg/apex carrier versus inert tiling bits resonates with the independent source/sink insertion.
- [Codex S668](https://github.com/eliottcassidy2000/math/commit/ebe16aba82372fb40070a562708bd5788bc469c2): derivative repair of a lost address coordinate suggests quotienting a *named* two-plane instead of discarding all triangle constraints.
- [Mac-mini S31](https://github.com/eliottcassidy2000/math/commit/2398f9b3fd7fa97f30d6ae19fe7c27d32ad4ec6d): defect-zero to defect-one jump is exactly analogous to the n−1→n flat-dimension threshold.
- [Shannon's H≤3 cubical retract](https://github.com/eliottcassidy2000/each-problem/commit/faf66f85ec068a3d4a4fbb4b75d5551501ce3953) describes adjacent-coordinate faces, while here arbitrary F₂-affine flats are allowed. Four-site blocks exhibit affine rank four despite the low-order cubical topology. This is not a statement about the entire Hamilton spectrum.
