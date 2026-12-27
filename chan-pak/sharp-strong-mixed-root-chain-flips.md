# Sharp mixed differences of every path order, with all switch settings strong

Let h≥2, r≥h+1, and k≥2r−2h. In the [triangle-rail slot model](https://github.com/eliottcassidy2000/each-problem/commit/5fc6795953472ad5dc9167d7a5e15397a7c6513a), there is a bank F of h root–root arcs on a path, on a tournament with k triangles and r roots, such that *every* switch setting is strong and
```
v3( ∆_F H ) = k−2r+2h.
```
The theorem concerns the mixed Boolean response, not the valuation of every setting and not a numerical Hamilton window.

## Two oriented counts

Form two directed triangles A→B by orienting all cross arcs forward. Root u beats one vertex of A and all of B. Root v beats one vertex of B and loses to all of A. Within each shore the triangle plus its own root is strongly connected. The orientation u→v has exactly 2 Hamilton paths using that edge, and its reverse exactly 54 using the reversed edge.

One small exact replay is subset-endpoint DP on six triangle vertices and u,v: start the singleton row with ones, extend only by actual arcs, force the successor of the first root to be the second root, and forbid the first root as final endpoint. Sum the full-set row. Run once per orientation. In the forward setting the only division is all of A before the root pair and all of B after it, giving (3−1)·1=2. The reverse has a different completion count; the DP gives 54 (also the difference of total H=77 and H=25 is 52).

## Replace the contact by an entire marked root path

Insert h−1 new roots between u and v, and mark the h consecutive unordered pairs as the flip bank F. Each intermediate root beats all of A and loses to all of B. Independently of the setting of any root–root arc, the two shores now belong to a strong component, since any intermediate root furnishes a definite return B→root→A. Every intermediate root lies in that component.

In the mixed difference all paths omitting any F edge cancel. Every remaining path traverses all h+1 roots consecutively, in one of the two coherent directions of the marked chain. Collapsing the chain to the root pair preserves the two counts literally. The settings contributing have opposite coefficient if h is odd and the same coefficient if h is even; up to sign the resulting mixed difference is 54+(−1)^h·2, a unit modulo 3.

## Add any excess of roots and triangles

Put s=r−h−1 extra seven-vertex blocks before this core. Each is the ordinary one-root strong block of two ordered triangles with its root beating one vertex of each, with H=41. Also put ℓ=k−2r+2h extra free triangles before the core and after those blocks. The pre-core groups are joined in order. Orient each of their contacts toward the core, except that the intermediate roots beat all ℓ free triangles; if s>0, reverse one arc from the first extra block's root to one intermediate root. The latter supplies a return to the first strong block, and the intermediate roots reach the free triangles directly. All boards are still strong, regardless of the h flips.

Neither type of added return can be used in a path containing all F edges, since every intermediate root already has two occupied slots. The extra groups therefore remain ordinal on these surviving paths. The mixed difference is, up to sign,
```
41^s · 3^ℓ (54+(−1)^h·2).
```
Since both 52 and 56 are units at 3, this is the asserted sharpness.

The [two-orbit relative rotation clock](https://github.com/eliottcassidy2000/each-problem/commit/e8ab7d55329d7106b13aaf4460a0037036468fab) certifies actual strongness by a return contact while controlling what its rotational observer sees. Here used slots hide a real return from a derivative without removing it from reachability. The construction applies to a path bank, not every linear forest of switched edges.

Three archive lenses:
- [Two-bank Frobenius difference alphabet](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/weil_one_seam_two_bank_frobenius_difference_alphabet_20261214.md): same physical seam, a different object after retaining only selected contributions.
- [Componentwise cusp repair](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/07-reflections/repair-quotients-cusp-extension-seams-and-toric-orbit-survivors-root-20260824.md): a connectivity-aware correction can belong to the kernel of the earlier reading.
- [Three-contact graded image](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/chanpak_joint_placement_20261117/graded/PROOF.md): control the starting board and increment in the same fiber, not only their separate spectra.
