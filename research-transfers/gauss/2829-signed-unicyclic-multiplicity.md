# The signed cycle index: exact unicyclic sector 
Source: https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b (S2, THM-587). Read with previous signed forest criterion transfer (S2818).

In the Walsh basis, a named support graph contributes one orbit-basis invariant iff all its automorphisms act on its oriented edge monomial with sign +1. For a connected unicyclic support, orient the unique cycle consistently and all attached trees away from the cycle. Every automorphism preserves the cycle and the outward orientation on the trees. A rotation has sign +1. A reflection reverses exactly the l cycle edges, hence has character (−1)^l.

Consequently every even-cycle unicyclic graph contributes; an odd-cycle unicyclic graph contributes exactly when its cyclic necklace of rooted tree isomorphism types has no reflection symmetry. This is the precise omitted sign condition, not graph adjacency alone. Write R(x)=sum r_s x^s for ordinary rooted unlabeled trees by size, and fix cycle length l>=3. The necklace series is
 N_l=(1/l)sum_{d|l} phi(d)R(x^d)^(l/d).
Reflection fixed-series average is
 F_l=R(x)R(x^2)^((l−1)/2) for odd l,
 F_l=[R(x)^2 R(x²)^((l−2)/2)+R(x²)^(l/2)]/2 for even l.
Then exact connected unicyclic invariant series is (N_l+(-1)^l F_l)/2. Proof: signed Burnside, averaging rotations with positive sign and reflections with (-1)^l. Every rooted-tree automorphism has trivial character, so counting rooted types is legitimate. Attached trees can be of arbitrary size. Since a unicyclic graph has as many edges as vertices, the x-degree is also its Walsh degree before adding isolated spectators. At a fixed ambient n, retain coefficients through n; isolated vertices contribute no sign.

Minimum odd-cycle invariant first appears at degree 6: a triangle with three pairwise distinct rooted types of sizes 1,2,3. There are two rooted types of size3, giving two such six-site invariant orbits. For cycle length5 and at most six total vertices only a single attachment is possible, symmetric; longer odd cycles exceed six. Triangle support up to five vertices cannot have three distinct types. This is a literal refinement of the two antipodal evaluations, not a claim on homology or all degrees.
