# Returning to the original seam recharges once, not indefinitely

For a tournament L with root z let H count Hamilton paths, D count ordered 2-covers with the second path starting z, E count Hamilton paths ending z, and S count Hamilton paths in L−z. Empty paths are allowed in the first cover slot; H(empty)=1. The [right-return update and +2 preparation](https://app.slack.com/archives/C0CR5PHT4LR/p1798216952971489) and the [four-state triangle chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798216936061909) motivate re-marking the original z instead of one of the newest vertices.

Add y with y→z and all other old vertices→y. Attach the ordinary triangle seam at y: y→b→w→y, all vertices of L beat both b,w. Then re-mark the original z. The exact macro transfer is
```
(H,D,E,S) ↦ (3H+3D−E, 12D−3S, S, 3S).
```
This enables one genuine recharge at a strong rooted input with S=1 (when the head/tail conditions give E=1), but does not preserve the possibility indefinitely.

The H formula composes the prior updates: the first return gives H₁=H+D−E and D₁=H+D, then the triangle adds 2D₁.

For the D formula, in an ordered 2-cover with the second path starting at z, the single exceptional back-contact y→z cannot be used. Thus the new triangle is used purely as terminal suffixes on the two paths of an old cover; there are P₂(C₃)=12 assignments of its vertices to the two ordered suffixes. All are valid except if the old marked path is the singleton z and its new suffix begins y, because the edge is y→z. Exactly S old covers have singleton z, and exactly three of the 12 suffix pairs begin their specified second suffix at y. This gives D′=12D−3S.

For the E formula, a new Hamilton path ending at z must come from the triangle placements where b,w occur immediately before y and y is immediately before z, because all three new vertices otherwise cannot return to any old vertex. More directly, the only way to start processing the new triangle and then leave it is by y→z; to use all three before that exit, their unique triangle Hamilton path ending at y is b,w,y. Therefore an arbitrary Hamilton path on L−z precedes b,w,y,z, and E′=S.

After deleting z, the first return y becomes a global sink on L−z. At this rooted intermediate board H₁=D₁=S, so the triangle extension gives 3S. In particular when S=1 the first re-marking has E′=1, but S′=3; a second iteration gives E″=3. For a nontransitive old L, no vertex deletion in the new board leaves a transitive tournament: L contains a directed triangle disjoint from the new y,b,w triangle. This rules out resetting S to 1 by any choice of new root, although a different gadget or a different terminal-only reset is not excluded.

The four equalities were independently replayed by subset DP for 285 labeled old-board/root panels through old order four. These are exact rooted counts, not a general Chan–Pak theorem.

Three archive lenses: [composite-rung shortcut failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15010-L15016) warns that a one-turn reset need not iterate; [three-cycle cusp](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35880-L35886) isolates a minimal surviving obstruction; [even-gon degeneracy wall](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58780-L58788) distinguishes changing the mark from changing the underlying object.
