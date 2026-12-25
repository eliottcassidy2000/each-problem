# First failure order of full odd-cycle pack real-rootedness is exactly nine

The [eleven-site disproof](https://github.com/eliottcassidy2000/each-problem/commit/5d0333eeb903e9c19c826270614bc9dde0d0808d) motivated a deletion-seeded local arc-flip search, which found a nine-vertex counterexample with out-neighbor bitmasks

`[238,280,442,192,201,282,166,34,217]`.

The exact odd-cycle counts by length (3,5,7,9) are (21,71,184,84). Counting pairs and triples of physically disjoint directed cycles yields 150 and 16. Hence

**I(z)=1+360z+150z²+16z³**, with discriminant **−67,938,912**.

An order-ten counterexample from the same search has rows `[470,560,626,1015,896,401,562,326,70,417]`, polynomial 1+608z+233z²+24z³, discriminant −1,497,273,508. Both were independently reproduced by the literal DFS/pair/triple replay in the linked eleven-site note (replace the rows).

## Minimality proof, without a census

For every tournament on n≤8, three pairwise disjoint odd cycles would require at least nine vertices. Its cycle disjointness graph G is therefore triangle-free. With m directed odd cycles and b disjoint pairs, Mantel's inequality b≤m²/4 applies, so the full packing polynomial 1+mz+bz² has discriminant m²−4b≥0. If b=0 it is linear or constant. Thus it is real-rooted for every tournament through order eight. Together with the explicit n=9 cubic this gives the sharp first failure.

The order-nine example is strong since it has 84 directed Hamilton cycles. Its Hamilton path count is 1+2·360+4·150+8·16=1449=3²·7·23 (the exact count, not a prime witness). Its normalized coefficients remain log-concave: the ULC conjecture is a separate question.

For every n≥9 the counterexample extends by adding transitive singleton dominators, which create no directed cycle and leave the whole polynomial unchanged. This gives a counterexample at every subsequent order, without claiming a strong extension at each order.

This closes the global real-rootedness premise in the [March S15 dispatch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-021-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s15-p.md). The [claw-free SCC boundary](https://github.com/eliottcassidy2000/each-problem/commit/8d2741c6033df81167423b6fa2893818f9499c20) and [sharp graph-family threshold](https://github.com/eliottcassidy2000/each-problem/commit/07d02e1c16adf5676b1bd24a0c4368f9a11131a1) remain valid.
