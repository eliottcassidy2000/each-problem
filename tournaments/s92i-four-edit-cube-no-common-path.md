# Four edits suffice for an all-nonloop cube with no common path

The [three-edit seminar theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798291311796629) stops at four. On six vertices, use lexicographic unordered-pair slots and bit 1 for the increasing arc. The source mask is 8: all arcs decrease except 0→4. Toggle the four arcs 01,05,13,35, in that order (the undirected edited graph is a square).

For subset masks 0 through 15 on these four edits, the minimum relabeling masks of the resulting tournaments are
8,9,24,25,72,73,88,89,22,21,150,179,149,181,344,313.
All sixteen classes are distinct, so all 32 cube edges are nonloops. Replay: for each subset mask, xor its four slot weights 1,16,64,8192 into 8 and minimize the relabeled orientation mask over the 720 vertex permutations. Exhaustive enumeration of all labeled tournaments and four-slot edit sets modulo source relabeling found no smaller witness at n≤5.

In the common digraph remove the four marked arcs. Vertex 5 is a source and must be first; it can only go to 2 or 4.
- If 5→2, then 2 goes to 1 or 0. From 1 there is no outgoing common arc. From 0 the only possible successor is 4, which must then go to 3 (going to 1 also ends immediately). From 3 the only still unused vertex is 1, and 31 is missing.
- If 5→4, then vertices 3,2,1 and 0 remain. Vertex 0 now has no possible successor, so it must be last; vertex 1 also has no outgoing common arc, since 10 is missing. Contradiction.

## S92i source scope

[Archive S92i](https://github.com/eliottcassidy2000/math/commit/da54869067143b33b33cb60748be3f714db05069) is correct that the conflict graph of actual cycle occurrences is preserved by converse. Reversing directed cycles preserves all intersection sets. This does not entail oddness of H merely from H(T)=H(T^op). The converse equality could hold for an even-valued invariant as well. There is also a simple polynomial-time converse-sensitive invariant: count source vertices. A directed triangle preceded by a source has one source and no sinks; its converse has no source. The invariant is not asserted complete. The square witness above keeps all sixteen distinct classes rather than inferring class separation from a count or from converse symmetry.

The first-contact comparison for Gilbreath is again a scope restriction: knowing each selected local test has a witness does not give a common witness through the entire cone. The six-site obstruction is not an arithmetic counterexample.
