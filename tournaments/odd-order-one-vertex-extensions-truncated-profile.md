# Odd-order single-vertex extensions of the truncated cycle-use collision

The [eight-site founder pair](https://github.com/eliottcassidy2000/each-problem/commit/fb17b0e929f4c75ed15e0c5d2fdf1fbb6a93a32f) has masks 2233396 and 2233460 in lexicographic upper-pair convention (bit one means smaller points to larger). It has equal joint actual arc-use (C3,C5) keys, Hamilton counts 589 and 585.

Here all strong one-vertex extensions of four explicit paired founders were compared, allowing the new incident masks to be **different on each side**. For the even-order wraps use A→X→Y→A, X,Y equal transitive blocks. A nested wrap repeats the singleton X,Y operation. Add a new vertex z; mask b has bit i=1 iff old i→z. All 2^m−2 nonconstant masks produce strong extensions because the old board is strong.

| resulting order | original board | masks on each side | distinct keys on A side | crossing pairs | H-conflicts |
|---|---|---:|---:|---:|---:|
|9|literal A,B|254|246|16|0|
|11|singleton wrap|1022|1012|16|0|
|13|nested singleton wrap twice|4094|4082|16|0|
|13|equal transitive blocks of two|4094|4082|16|0|

Every crossing pair uses precisely the following low-byte mask pair:

    (143,14),(54,44),(133,56),(165,58),(62,60),(248,97),
    (232,105),(56,133),(15,142),(138,147),(23,150),(22,151),
    (154,155),(58,165),(105,232),(97,248).

The high bits on BOTH sides are the same: add 512 for order11, 2560 for nested order13, 3072 for equal-block order13. In particular all matching new vertices join the founder module and no genuinely nonmodule extension makes a collision across these paired boards. At order9 all sixteen matches are genuine isomorphisms or converse-isomorphisms, checked by backtracking with degree and adjacency matching. In the later cases this equivalence is preserved by the corresponding wraps (for converse exchange the two transit blocks, reversing their order within each transitive block). The Hamilton counts were computed directly in all four banks. The equal-count result is not a proof that unrelated odd-order collisions are impossible.

## Reproduction algorithm

1. Build the founder matrices by visiting i<j in lexicographic order.
2. For each mask in 1..(2^m−2), adjoin z with i→z iff mask bit i=1.
3. For each smallest cycle vertex s, recursively enumerate distinct directed walk vertices greater than s, to lengths 3 and 5. When the last vertex points to s, increment the matching length count for every directed arc of the closed word. Sort all unordered-pair tuples of the counts on their actual oriented arc. Map each complete key to its list of incidence masks, not merely one representative.
4. Intersect the two key maps, enumerating all crossing mask pairs. To calculate H, let d[S,i] count directed paths ending at i using exactly S; initialize singleton 1 and append each j outside S with i→j. Sum d[all,i].
5. Test isomorphism via backtracking: candidate image of a vertex must have matching outdegree and matching directions to all previously mapped vertices; test converse separately.

Independent restricted module quotient replay: retaining A as a single marked module with 3 or 5 exterior vertices, consider all quotient masks, identify only permutations fixing the module label (not global converse). There are 12 and 296 rooted quotient classes, of which 4 and 194 are strong. Comparing the identical exterior on the two founders gives zero crossing matches, even allowing the second founder's converse. This smaller check does not exclude different exteriors; it is separate from the one-vertex extensions above.

The point is the distinction between a genuine truncated observer collision and an apparent match obtained by extending a founder until the formerly distinct local cards become literally equivalent. See also [named disjoint bases](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/marked-clock-sharp-disjoint-basis-and-cycle-packing.md).
