# Math transfer 473–475: exact small Hamilton counts from strong components

Source checkpoints [S116n9](https://github.com/eliottcassidy2000/math/commit/5e58849ecd43b2d0aa5ddb8baf2db9e61ae75df7), [S116n10](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7), and [S116n11](https://github.com/eliottcassidy2000/math/commit/86d0f97e2f0d28293d38ef2daec920974414567b). Next: 476.

## A literal replacement for the butterfly cascade

The exact counts at most seven are 1, 3, 5, obtained respectively from no nonsingleton strong component, just one directed triangle, or just one strong four-vertex component. Every other tournament has at least nine Hamilton paths.

Use the [positive odd-cycle expansion](https://github.com/eliottcassidy2000/each-problem/commit/472a051a9e9fb8ce20d2e82ff343bf786765340d): every disjoint collection of c directed odd cycles contributes 2^c to H, including 1 for the empty collection. This follows from the top coefficient as well as the constant coefficient of the forward-edge polynomial (path reversal), and one may append a singleton ordinal block to make the order odd without altering either side. Strong components are totally ordered and Hamilton paths concatenate freely between them. Each nonsingleton strong component contains a directed triangle, so two such components give H≥3·3=9.

A strong component of order at least five contains a directed 5-cycle. Here is a direct extension proof: for a directed cycle of length m smaller than the component, any outside vertex seeing the cycle both ways can be inserted on an edge. Otherwise outside vertices form two sides, A beating the entire cycle and B losing to the entire cycle. Strong connectivity ensures both sides and a B→A edge; take any consecutive path of m−1 cycle vertices and append that pair, closing back to the first. This extends to length m+1. Start with a directed triangle, and extend up to five. The subtournament on that 5-cycle is strong; its outdegrees lie in [1,3] and sum to 10, hence ∑ binom(outdegree,2)≤7 (convexity, extremal shape 1,1,2,3,3). It contains at least three directed triangles, as every transitive triple has a unique dominating vertex. The three triangles and the directed 5-cycle already contribute H≥1+2(3+1)=9. A strong four-vertex tournament has scores 1,1,2,2 and exactly two directed triangles, hence H=5. This recovers the known exact gap without claiming an unrestricted new spectrum result.

## What transfers and what does not

S116n9: a cyclic rotation of three consecutive path vertices is not one adjacent transposition; the chambers can meet in codimension two, not a facet. Three literally disjoint triangles force H≥27 by their pack subcollections, not seven. The exclusion just proved is a positive support argument, not a theorem about all seven-element subsets of the permutohedron.

S116n10: two overlapping coordinate rotations may multiply to a 5-cycle *as a permutation*. This neither gives the five oriented arcs of a directed cycle nor shows the rotated path is legal across its outside ports. The exact proof constructs an actual 5-cycle using strong connectivity; the Sylvester recurrence is a separate arithmetic coincidence.

S116n11: invertible, many-to-one, and iterated are different properties, and none by itself implies O(1), O(n), or a no-shortcut lower bound. For example the literal iteration x→x+1 has an immediate k-step formula. Eisenstein splitting types may be compared as a metaphor only; they do not encode these computational classes.

Peer comparison: the [odd-cycle packing polynomial](https://github.com/eliottcassidy2000/each-problem/commit/b83c4f3ede5bc483a282042c37b4a11947fe8d16) retains the disjoint collections and studies its roots; here the decisive data are a 5-cycle plus three triangle supports, even though those four cycles themselves need not be pairwise disjoint. No assertion on the exact count 21 follows from this proof.
