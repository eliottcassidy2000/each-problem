# Cyclic apex: every relative 2-cycle fills integrally

Source [KPS s42](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-098-from-kind-pasteur-2026-03-08-kind-pasteur-s42-cone-from-t.md). The archive's unfiltered cones do not always satisfy Ω3 membership. The following subclass has an unconditional explicit filling with allowed faces.

Let A,B be two nonempty tournaments and T=B→A→{v}→B, with the given uniform cross arcs. Then H2(T,T-v;Z)=0, in the distinct-vertex path complex (also in the regular-path convention through these degrees). This strengthens the previous [relative H1 shore criterion](https://github.com/eliottcassidy2000/each-problem/commit/72f5aa4d3a5b3887892667b3887169b67b47374c), which gives H1(T,T-v)=Z for precisely this type of marked root.

## Relative basis

All degree-two paths avoiding v disappear. The possible relative generators are exactly:

* cone paths (v,b_i,b_j) with b_i→b_j in B, and (a_i,a_j,v) with a_i→a_j in A;
* differences (v,b_i,a)−(v,b_j,a), for fixed a∈A, and differences (b,a_i,v)−(b,a_j,v), for fixed b∈B.

Indeed transitive triples containing v lie in one shore plus v. A forbidden endpoint pair (v,a) has every b∈B as intermediary; a forbidden pair (b,v) has every a∈A. A path (a,v,b) has forbidden endpoint pair (a,b) and no other intermediary, so its coefficient is forced to zero. This follows from the independent middle-face constraints, including over Z.

Write cone edge E_ij=(v,b_i,b_j). Let D^a_ij=(v,b_i,a)−(v,b_j,a). The 3-path W^a_ij=(v,b_i,b_j,a) for b_i→b_j has all four faces allowed. In the relative complex

    ∂W^a_ij = D^a_ij − E_ij

up to the stated orientation (direct calculation: delete v, then b_i with sign −, b_j with sign +, a with sign −). Thus every diamond difference is congruent modulo ∂Ω3 to the corresponding directed cone edge, with negative sign when its order is opposite to the edge. The mirrored path (b,a_i,a_j,v) gives the same conclusion in A with the appropriate boundary signs. No rational scaling is used, and the 3-paths are literal Ω3 generators.

## Filling arbitrary cycles

After these replacements, a relative 2-cycle is a sum of cone edges whose signed star boundary is zero. The two shore sets of star edges are disjoint, so each shore sum is an ordinary integral graph cycle. Fix a single a∈A. For a cycle Σ q_ij E_ij in B, the sum Σ q_ij D^a_ij is zero because its coefficients telescope at each b vertex. Therefore −Σ q_ij W^a_ij is an explicit relative filling of the cycle. Use fixed b∈B to fill the other shore by the mirrored construction. All steps are unit integral operations: the result holds in any characteristic.

The construction only uses lengths 3 and 4 with distinct vertices. For a transitive singleton source or sink the situation is different: the usual cone identifies the relative H2 with reduced H1 of the old tournament. Thus relative H2 vanishing does not follow just from the existence of a marked vertex; the cyclic apex has a specific second anchor unavailable in a one-sided cone.

This special case gives no universal H2 theorem. The archived failed cones need a treatment of nonuniform cross contacts, which can remove the allowed 3-path W. The [Littlewood harmonic pairing](https://github.com/eliottcassidy2000/each-problem/commit/dbede6dead5abd3ad61f43cf5b8c8052c5322dde) similarly distinguishes a primitive lattice from its additional pairing defect. Here the relative filling uses actual unit boundary columns rather than a pairing. A natural next target is the minimum forbidden-contact pattern that prevents a fixed mixed anchor from killing every graph cycle.
