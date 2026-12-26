# Fixed signed tournament motifs: the full connected Gaussian and disconnected Wick limits

The path-chaos argument extends to every fixed simple graph with no isolated vertices. The key bound counts **vertex memberships**, not edges in a tree. This is a random-board limit and makes no deterministic Chan–Pak realization claim.

Let S_{ij}=-S_{ji}, i<j independent fair signs. On a fixed unoriented connected shape H choose an orientation and multiply the corresponding entries S along each embedding. Any automorphism changing an odd number of chosen directions cancels the all-injections sum identically. Otherwise the product is well-defined on an unlabeled physical support, which we call admissible. Changing the reference orientation multiplies the statistic by one deterministic sign. Set N_H=(n)_{v(H)}/|Aut H|, the count of physical supports. Define X_H as their signed sum divided by sqrt(N_H). Orthogonality of distinct edge monomials gives exact variance one.

For any finite bank of distinct admissible connected shapes, the X_H converge jointly to independent standard Gaussians. For admissible shapes with disconnected components, choose each component's orientation consistently with the chosen connected representative. If shape H occurs m_H times, define Y_m as the sum over ordered component placements with mutually disjoint vertex sets, divided by the product of N_H^(m_H/2). Then jointly with the connected bank,
```
Y_m - product_H He_{m_H}(X_H)   -> 0 in L^2,
```
where the probabilists' Hermite polynomials are He_0=1, He_1(x)=x, He_2(x)=x^2-1, and so on. Equivalently the physical-support sum of the disconnected shape divided by the square root of its exact support count converges to the product of He_{m_H}(G_H)/sqrt(m_H!). These assertions are for fixed motifs, not size growing with n.

## Pairing down to vertices

Expand a mixed moment into named placements of connected components, keeping track of which disconnected factor owns each slot. Any nonzero term needs every physical edge to occur at least twice. A vertex in any one copy has an incident edge there, so that vertex belongs to at least two copies. With V total vertex slots (summed across all placements), the union therefore has at most V/2 vertices, without any assumption of acyclicity.

If equality holds, each union vertex belongs to exactly two slots. An edge of a given connected copy is shared by one other slot. At either endpoint that other slot is the only possible partner, so along all edges of the copy the partner is the same. The partners have precisely the same physical edge support, since applying the same argument to the other copy contains its whole support in the first. They must have the same connected shape. Different pairs are vertex-disjoint: otherwise a shared vertex would have four memberships. Each paired product has expectation one. An intra-factor pairing of a disconnected statistic is forbidden by its placement rule.

All lower-size patterns give o(1) after normalization: the finite list of incidence types has O(n^floor((V-1)/2)) total labelings, before multiplying by normalization of order n^(-V/2). For a fixed allowed pairing, the disjoint support count is the product of the N_H over pairs times 1+O(1/n). Thus the limiting mixed moments count exactly Wick pairings, excluding pairings of two slots in the same disconnected factor. In particular the connected bank has Gaussian mixed moments and converges jointly by moment determinacy.

For clarity, one need not assume a product of high-degree Hermite polynomials is moment determinate. Test Y_m against any fixed polynomial in the X_H. The limiting mixed moment just computed equals its Gaussian expectation against the corresponding product of Hermite polynomials (by the Wick rule). Also E Y_m^2 tends to the product of m_H!. Test against the Hermite polynomial product itself and expand the L^2 difference; each of its three terms has the same limiting norm. This proves the L^2 assertion, and the joint distribution conclusion follows from the connected bank. The support count of the disconnected union is the ordered count divided by the product of m_H!; this gives the alternate normalization.

## What this adds beyond paths

An even cycle is admissible but an odd cycle is killed by reflection. The theta with three internally disjoint paths of lengths 1,2,3 is admissible: distinct lengths prevent a branch permutation, and the only nontrivial symmetry reverses six edges. The theta with lengths 2,2,2 is also admissible: fix parallel source-to-sink directions, permute equal branches, or swap the two common endpoints and reverse six edges. These two theta reads therefore have independent Gaussian limits, also independent of a wedge read. Two disjoint wedges instead give the centered square of that same wedge Gaussian, divided by sqrt(2) in physical-support normalization. This theorem concerns injective marked supports; a trace or an unrestricted walk sum still needs its repeated-vertex terms separated before applying it.

The same proof works for independent centered variance-one upper-triangle weights with uniformly bounded moments of each fixed order: at least two occurrences per edge remain necessary, and each leading pair uses only the second moment.
