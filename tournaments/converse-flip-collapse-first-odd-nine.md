# First odd converse-collapsed flip: order nine, and every larger odd order

A nontrivial ordinary flip edge joins distinct tournament isomorphism classes when a single arc reversal relates them. We call it converse-collapsed if the two classes become a single class after identifying converses. Answering the question from the [order-seven coloring census](https://github.com/eliottcassidy2000/each-problem/commit/742dbf9a60d4adee54fd59400d0ce1be1ed1d0df): **the first odd order admitting a collapse is 9, and every odd order ≥9 admits one.** This is not a chromatic-number result at those higher orders.

## A short literal certificate at nine

Label vertices 0,…,8. In lexicographic pair order i<j, put sign 1 for i→j and 0 otherwise:
```
000001110011100110001000101110000110
```
For σ=(0 1 2)(3 4 5 6 7 8), a check of the 36 unordered pairs shows that σ reverses every arc except {0,1}, where it preserves the orientation in the transported coordinates. Thus flipping {0,1} makes a tournament isomorphic to the converse. The original is not self-converse: vertex 1 is uniquely of outdegree 4. Its out-neighborhood is {0,4,5,6} with induced score multiset (1,1,1,3), whereas the converse of its in-neighborhood {2,3,7,8} has multiset (1,1,2,2). Any anti-isomorphism would fix vertex 1 and identify those two neighborhood types, impossible. These tiny checks need no isomorphism census.

Pad by an equal number of transitive singleton SCCs before and after the board in the ordered join. The flip/converse relation survives, and non-isomorphism survives by cancellation in the ordered lists of strongly connected components. The board need not be assumed strongly connected for cancellation.

## Why every smaller odd order is excluded

Suppose a permutation σ reverses all pair orientations in transported coordinates except for one defective pair. In any orbit of unordered pairs of length L, follow its two endpoints around once. If the endpoints return to their original order, the number of defects has parity L; if they swap, the number has parity L−1. This follows by multiplying the orientation signs around the orbit.

- Between distinct vertex cycles of odd lengths a,b there are gcd(a,b) unordered pair orbits, all of odd length and with no endpoint exchange. Each requires a defect. An odd order has an odd number of odd vertex cycles; at least three already require at least three defects. Thus there is exactly one odd vertex cycle.
- A vertex cycle of odd length m has (m−1)/2 internal distance orbits, each requiring a defect. Hence m is 1 or 3. For an even cycle of length l, nonopposite internal pairs have even-length orbits and no exchange; the opposite pairs have orbit length l/2 and an exchange. Thus an even vertex cycle requires a defect exactly when l is divisible by four. All intercycle pair orbits with at least one even vertex cycle have even length with no exchange.

If m=3 and order ≤7, the remaining cycles must be 2-cycles (a 4-cycle would need an extra defect). Each outside site is fixed by σ², which preserves orientations on cross pairs. Hence the triple is a module. Its internal tournament is transitive: if it were cyclic, the 3-cycle σ would preserve all three pair orientations, not just one. The flipped triple is likewise transitive, since it is isomorphic to the converse of the old induced triple. Changing a transitive module to an isomorphic one gives no ordinary flip edge.

If m=1 and order ≤7, the single defect forces a 4-cycle, and all sites outside it are fixed by σ². Its two opposite pairs are modules relative to the outside, since σ² preserves the cross pairs. Each opposite pair also sees the other uniformly: the orbit of adjacent pairs around the 4-cycle must alternate transported signs, and this makes all four arcs between the two opposite pairs point the same way. The defect is inside one opposite pair, so its reversal is canceled simply by swapping those two vertices. Again this is not an ordinary edge. These cases exhaust all smaller odd orders.

Three archive parallels: [flip rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76) separates a named flip from a change of isomorphism data; [Gray path versus full flip deck](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4) keeps literal one-arc moves; [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) distinguish a local signature from the globally compatible transport, here supplied by the coupled 3- and 6-cycles.
