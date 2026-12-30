# Twin-extension perspective ledger: a structural explanation of the 56−48 gap

Chronological transfer codex:2026-05-31:S369. Source [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59909-L59918), [actual census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_tournament_56_bridge_s369.out), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-tournament-56-bridge-s369.md), all read. The archive asks for the eight extra perspective classes. We test the actual natural rooted-vertex extension by a twin, not an unspecified numerical correspondence.

## All-order correspondence

A perspective is a tournament with a marked vertex, up to isomorphism preserving the mark. Duplicate the marked vertex v into an ordered pair v0→v1 having identical relations to every other vertex. The child with the pair marked is unambiguously determined; reversing the order used to label the two copies has no effect on the unmarked or marked-arc class. Conversely an arc a→b whose endpoints have identical out/in relations to every third vertex can be contracted to one marked vertex. The constructions are mutually inverse modulo isomorphism, and commute with converse (reverse every arc, including the marked arc). Thus rooted n-tournaments correspond exactly to (n+1)-tournaments with a marked adjacent-twin arc modulo automorphisms. The unmarked child image is precisely the set containing at least one twin arc. Fiber size is the number of Aut(child)-orbits of its twin arcs. This theorem uses no tournament enumeration.

In particular the difference between unmarked child count and rooted-parent count is **not** in general the number of children outside the image: it is that count minus the excess multiplicities of children inside the image. The duplicate-parent ambiguity is real: for a transitive (n+1)-tournament the n adjacent twin arcs give n different rooted transitive parents, because vertices have different scores.

## Exact order 5→6 census

Enumerate bits in lexicographic pair order, bit one means smaller→larger, canonical minimum over permutations. Enumerate all 2^10 five-site boards and 2^15 six-site boards by orbit generation. For every five representative, take one root per automorphism orbit, create its duplicate (original→duplicate), and canonicalize the six child. Independent direct census groups twin arcs of each six board under its own automorphism action, and agrees exactly.

| fiber size | all classes | self-converse | chiral | strong | non-strong |
|---:|---:|---:|---:|---:|---:|
| 0 | 26 | 4 | 22 | 17 | 9 |
| 1 | 18 | 6 | 12 | 15 | 3 |
| 2 | 8 | 0 | 8 | 0 | 8 |
| 3 | 3 | 1 | 2 | 3 | 0 |
| 5 | 1 | 1 | 0 | 0 | 1 |

Thus 30 child classes are reached and 26 are missed, while the collisions consume 48−30=18 perspectives. The headline eight is **26−18**, not eight canonically identifiable extra classes. The 26 twin-free child masks are 10, 21, 72, 73, 80, 81, 83, 87, 140, 146, 147, 148, 149, 154, 156, 176, 177, 178, 179, 181, 282, 313, 314, 344, 345, 1332. The 30 images split into 8 self-converse and 22 chiral; the missing 26 split into 4 self-converse and 22 chiral. The exact two-census fiber law is {"0":26,"1":18,"2":8,"3":3,"5":1}. Raw twin-arc counts differ {"0":26,"1":17,"2":8,"3":4,"5":1}: one three-arc board has its three arcs in one automorphism orbit, so counting physical arcs without the orbit mark gives the wrong fiber. (The difference between the raw and orbit distributions identifies this phenomenon.) The fixed classes in the rooted perspective bank under converse are exactly 8, with 20 nonfixed pairs and thus 28 quotient classes. This is obtained by testing whether a reversing permutation fixes the marked root. By the all-order correspondence it also counts the converse-fixed child/marked-arc pairs. The child image has (30+8)/2=19 converse orbits, the full child bank (56+12)/2=34, so at quotient level 15 misses minus 9 collisions give discrepancy 6.

## LRC structural comparison

S367's eight missed stencils have four mirror pairs, repeated over seven odd shifts. Their full 56-cell mirror action is fixed-point-free, hence 28 quotient cells. The rooted tournament bank *also* has exactly 28 converse quotients, but it has 48 elements and eight fixed ones rather than 56 elements and zero fixed ones. A quotient-level cardinal matching is possible, but an equivariant bijection of original banks is impossible. This further explains why the old 56−48 comparison cannot supply a tournament-to-LRC proof. Keeping the marked adjacent-twin arc supplies a rigorous lift and a recoverable lost-information tag, whereas counting arbitrary vertex perspectives or the scalar cardinality throws this tag away. The first crossing/spectator distinction in the LRC stencil still needs a physical runner argument.

This note neither solves LRC nor asserts the historical perspective target intended twin duplication uniquely; it proves exactly what happens for this canonical and reversible marked extension.
