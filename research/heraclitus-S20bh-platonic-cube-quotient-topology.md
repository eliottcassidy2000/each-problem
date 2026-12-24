# S20bh revisit: genuine quotient cube topology, rather than Platonic f-vector

Historical source: kind-pasteur 2026-03-22 S20bh, pinned ee4522f9460790ec6aaff5e390ac8972fb7833bd, 07-reflections/the-five-platonic-tournaments.md, all 112 lines. Previous S20bg correction (each-problem@4d89e532de69516d253d8b38037e84494c1b5d5e) established native simple G5 orientable genus 2. Do not equate a coincident (V,E) with a spherical embedding. Here is the actual all-order geometric quotient, including folded edges.

Let V=R^{n choose 2}, identified with exterior square of the permutation representation R^n. The orientation cube [-1,1]^m has the tournament vertices, and S_n acts by signed permutation of positions. The polar is the m-dimensional cross-polytope with 2m vertices (signed arcs, not m unsigned axes). Only at m=3 is it the Platonic octahedron. The unsigned K4 arc-sharing graph L(K4) is an octahedron (12 adjacent pairs, 3 antipodal nonedges); its signed incidence vector angles depend on endpoint signs. There is no 4-pair disjoint class.

## Actual boundary quotient
Q_n=boundary([-1,1]^m)/S_n, homeomorphic to S(V)/S_n by radial normalization. It has dimension m-1, not 2: generic vectors have trivial stabilizer and admit an open local chart. The orientation character det(∧²π)=(det π)^(n−1) follows by multiplying the pairwise eigenvalue products. A finite group action on a sphere, after invariant triangulation and barycentric subdivision, gives rational quotient homology equal to invariants (averaging rational simplicial chains). Thus for n>=3, Q_n has rational homology of S^(m−1) if n is odd, and is rationally acyclic if n is even. If the global converse x→−x is also quotiented, its determinant is (−1)^m, so the rational sphere case is exactly n=1 mod4 (n>=3), and all other cases are rationally acyclic. These are rational homology statements, not claims of manifold or homeomorphism type.

Equivalent Euler proof: on a signed coordinate orbit of length l, a fixed vector has one degree of freedom iff the sign product is +. Let d count these positive orbits. Fixed locus on the boundary is S^(d−1), empty for d=0, Euler characteristic 1−(−1)^d. Averaging fixed-point Euler characteristics gives χ=2 for n≡3 mod4, χ=0 for n≡1 mod4, and χ=1 for even n; with converse, χ=0 for n≡1 mod4 and χ=1 otherwise. Indeed m odd for n≡3 mod4, and m even for n≡1 mod4. 

## Fixed face polynomial and actual quotient graph
On each coordinate orbit length l, a face can be free in all l coordinates or fixed in all. For + sign product there are two compatible fixed sign choices; for − only free. Burnside gives face-orbit polynomial
F_n(t)=(1/n!) Σ_π ∏_{positive orbits}(t^l+2) ∏_{negative orbits}t^l.
This counts face orbits by dimension, not a regular CW cell structure of the quotient. Stabilizers may fold a face within itself. The alternating sum of its proper coefficients must not be called the Euler characteristic.

Exact enumeration (all permutations, signed orbit products):
n3: [2,3,1,1]
n4: [4,10,12,10,4,1,1]
n5: [12,50,107,144,131,78,41,13,4,1,1].
The n5 vertex count is 12, but 50 distinct physical cube-edge orbits collapse to the native simple metagraph's 30 edges. There are 36 nonloop edge orbits (25 singleton pairs, 4 double pairs, 1 triple pair) and 14 iso-loop orbits; 12 loops have a reversal stabilizer, leaving 2 genuine circle loops. Subdivide each flipped edge at its midpoint: in the honest quotient of the graph skeleton this yields 24 vertices and 50 edges, first Betti number 27. For n4 the corresponding counts are 4 original vertices, 10 edge orbits, 5 nonloop and 5 loops, 4 folded, Betti 3. For n3: 2 vertices, 3 edge orbits, 1 nonloop and 2 folded, Betti 0. Higher quotient faces kill this rational H1, by the sphere/acyclic result above. This distinguishes the earlier simple graph's clique theta spine (Betti 2) from two genuinely different structures: quotient graph Betti 27 and full quotient rational 9-sphere.

Reproduction pseudocode: enumerate every tournament x as a bit word with lexicographic pairs i<j; for each permutation map bit at i,j to pair sorted πi,πj and XOR [πi>πj]. Canonical vertex min image. For each edge (x,k) with bit k zero, orbit under same map, resetting moved k to zero for canonical unordered edge. Record endpoint classes, and test if a permutation carrying k to itself maps x to x xor 2^k (fold). Exhausted 12,192,5120 labeled edges respectively. Face polynomial generated using same permutation cycles for n3..7. No general conjecture claimed.

Bridges: historical S20bg genus correction, S20be path-framed score zonotope, Klein/Noether's named seam holonomy, Erdős's current S215 exact 64 local-versus-global seam quotient. Numerical echo 50 vs native 30 is a literal orbit count, not a degree-57 obstruction.
