# Corpus C024 — exact unmarked count of the quaternary tournament hierarchy

Source coverage: full forwarded conversation lines 11501–12000, 500 lines read. The source defines a marked quaternary tree with one of four order-four tournament states at each internal node. We prove its unmarked count, symmetry and converse law; the raw transcript is not reproduced.

## Uniform module partitions are unique

Theorem. If a tournament admits a partition into modules all of the same size m, that partition is unique as a partition of its physical vertex set. (m=1 or the whole set is immediate.)

Proof. Compare two such partitions P,Q. A Q block not equal to a P block intersects at least two P blocks, and every intersection is proper because the blocks have the same size. If Q intersects several P blocks, take a vertex of each intersected block outside Q. As Q is a module, the chosen vertex sees every vertex of Q in the same direction. The arcs between P blocks are uniform, so for each intersected P block its quotient vertex is either a source or a sink in the subtournament of all intersected blocks. A tournament of three or more vertices cannot have this property at every vertex. Thus Q intersects exactly two P blocks, say i,j with i→j in the P quotient.

In P_i, the intersection Q∩P_i is a suffix in the literal sense that every vertex outside it in P_i points toward it (the outside vertex also points to Q∩P_j). In P_j the intersection is a prefix, with the reverse uniform orientation. Further, {i,j} is a two-vertex module in the quotient: every other P block sees the two Q intersections identically. Notice that two disjoint nonempty suffixes cannot occur within a tournament (each would have to point into the other), and likewise for prefixes.

We now draw one directed edge i→j for each crossing Q block. At most one outgoing edge and at most one incoming edge can occur at each P block, since the Q intersections are disjoint suffixes or prefixes. Every touched P block is partitioned by at least two crossing Q blocks: a contained Q block of size m would equal it and preclude a crossing. Therefore a nonempty crossing graph must be a disjoint union of directed cycles. But no directed cycle can consist of successive twin-module pairs {i,j}: if i→j→k with {j,k} a module, then i→k, and iterating along distinct vertices forces the first vertex to point to the last, contradicting its return arc. A 2-cycle is also impossible because quotient pair orientation is fixed. Hence there are no crossing Q blocks; P=Q.

In particular this does not require primeness of the top root or connectedness of its children. Equal size, rather than indecomposability, guards the exact recursive quotient. Unequal blocks do not satisfy this uniqueness (a transitive three-site tournament has overlapping size-two intervals).

## Exact class and automorphism recursion

Let a_r count isomorphism classes of tournaments of order 4^r formed by substitution of four order-4^(r−1) children into one of the four unlabeled four-vertex tournament types. Put a_0=1. The unique equal-size module partition guarantees that any isomorphism must act by a top quotient isomorphism and child isomorphisms, and conversely any such compatible choice works. Each root quotient can be treated separately.

The four quotient classes are transitive, one cyclic triple above a singleton, one below a singleton, and one strong four-site class. The first and last have trivial automorphism group, the middle two have C3 rotating the cyclic triple. This follows by enumerating the six arc positions of four sites, or by examining their scores and cyclic triples. Burnside on child assignments gives exactly
 a_r=2a_(r−1)^4 + 2 a_(r−1)·(a_(r−1)^3+2a_(r−1))/3
     =(8a_(r−1)^4+4a_(r−1)^2)/3.
Thus a_1=4, a_2=704 (not the 1024 marked addresses). Every child assignment orbit is actual; no extra identifications at later sizes arise by moving the module boundary.

The full automorphism order for a hierarchy is the product of child automorphism orders times the size of the root's color stabilizer (color = child isomorphism class). For each cyclic-triple root this latter factor is 3 if all three of its cyclic children have the same class, and 1 otherwise. Trivial-root factors are always 1. This yields a recursive exact marked/unmarked symmetry ledger, not merely a root count.

## Self-converse and entropy

The source interprets root states as the four units mod8. Converse intertwines the two cyclic-triple/singleton root types, so neither yields a self-converse hierarchy. The transitive and strong four-site roots have a reversing involution of two pairs (their automorphism group is trivial, so the reversing map is unique; a reversing involution on four sites cannot fix two sites). An assignment is self-converse precisely when the paired child classes are converse. Thus the exact number c_r of self-converse classes for r≥1 is 2a_(r−1)^2, including the two self-converse root types at rank1. The quotient proportion c_r/a_r tends to zero, asymptotic 3/(4a_(r−1)^2).

Let L_r=log2 a_r. From the class recurrence,
 L_r=4L_(r−1)+log2(8/3)+log2(1+1/(2a_(r−1)^2)).
Therefore L_r/4^r increases to the convergent explicit series
 Σ_(i≥1) 4^(−i)[log2(8/3)+log2(1+1/(2a_(i−1)^2))]
 = 0.620687249555... .
The last displayed approximation follows evaluating the first eight terms with a geometric tail bound below 0.000008, or summing the constant log term exactly and bounding the remaining correction by its double-exponential decrease; the latter certifies the displayed digits. The marked rate 2(4^r−1)/(3·4^r) tends to 2/3, so the entropy loss per physical leaf is about 0.0459794171 bits. This is the exact scoped hierarchy discussed in the source, emphatically not all tournaments or an algorithm for unrestricted A000568.

## Independent finite replay

Complete all labeled tournaments n=4,6 with all same-size partitions into modules of size2 or3, plus 3,000 deterministic masks for each of n=8 sizes2 and4. 1,239,392 partition tests, none with two different equal-size module partitions. The four n=4 canonical masks in lexicographic ascending-arc bit convention were 0,2,4,5, with automorphism sizes1,3,1,3 and anti-isomorphism counts1,0,1,0. All-order partition proof controls arbitrary depth.

Three public archive roots:
- https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe class weighting: the marked address loss is actual root stabilizer accounting.
- https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0 metagraph adjacency: changing a root coordinate changes a whole physical module block, not one arc of the fine board.
- https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483 tile-diagonal classes: equal-size seam uniqueness is exactly what permits the marked quotient here.
Peer connection: https://github.com/eliottcassidy2000/each-problem/commit/eaa636b3f1f914a9d049df88587533c884b08a74 Gauss's split entropy formula tracks an actual split stabilizer. Here the split itself is intrinsic, although root color and child labels still need quotienting. No full Hamilton/Collatz/Fermat-prime/Gilbreath proof.
