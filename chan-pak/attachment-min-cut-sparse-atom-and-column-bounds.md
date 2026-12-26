# Single-run triangle attachment: sparse cuts and the whole-column gap

In the triangle-attachment network on (b,x) in C3 × A, an A-path of odd vertex count from x to y contributes its complementary Hamilton count to (b,x)→(b−1,y). A path of even vertex count contributes the same weight to both (b,x)→(b,y) and (b,x)→(b+1,y), with b mod 3. Let H=H(A), and assume A is strong and has at least three vertices.

## At most one bit per column

Every such cut with at least two selected columns has outgoing capacity at least 3H/2, and the same holds for incoming capacity by reversing A and reflecting the triangle labels.

Fix a spanning Hamilton path P of A. At each selected column x, charge the suffix starting at x, using the prefix of P as the complementary spanning path. Summed over all P and all charged roots, these are distinct terms in the capacity: concatenate prefix and suffix to recover P. For an even suffix at least one arc exits because the two destinations are distinct bits of the terminal column. For an odd suffix the only way to lose its exit is that the terminal column is selected with color b_x−1. In particular a selected terminal column itself always supplies an exit.

If the selected colors are all equal, choose any two roots; both charges always exit. Otherwise choose two roots of distinct colors. When the terminal column is neither of them, either both root charges exit, or one exits and the selected terminal gives a second exit. When the terminal is one of the two roots, at most one of the two terminal labels can suppress the other root: the color relation is one-way in C3. Thus at most H_end(y) paths have a potential loss, for that one root y. Since y has an outneighbor, H_end(y)≤H/2: remove the final y and insert it immediately before its first outneighbor in the remaining path. The previous vertex, if present, beats y, and removing y and appending it recovers the input. The image never ends at y. This proves the bound.

In the peer's rotation-uncrossing reduction, this eliminates every nonsingleton sparse atom for the bridge-induction target H(A)+2h_(k−1), conditional on the previous floor H(A)≥h_k and the bridge recurrence h_k≥5h_(k−1). This does not imply a minimum is a singleton, since the best singleton can exceed that target.

## Whole columns

For the cut X|Y of the core A, write P0=H(X)H(Y). Its whole-column capacity is at least
3 max(P0, (H−P0)/2).
The factor 3 is the number of triangle rotations; paths of even vertex count receive two arcs per rotation, so the unweighted path bound suffices.

For each pair of Hamilton paths on X and Y, choose the last vertex x of the X path that beats any vertex of Y (exists by strongness), and any such y of Y, deterministically. Use the X prefix through x followed by the Y suffix from y. Its complement is the Y prefix before y followed by the X suffix after x: every vertex of that suffix loses to every vertex of Y. Read the X prefix then suffix and the Y prefix then suffix to recover the original pair. This gives the P0 bound.

Separately use the odd-cycle expansion H(T)=sum 2^(number of cycles) over packs of vertex-disjoint directed odd cycles. Packs contained on the two individual shores have total P0. From each other pack choose a crossing odd cycle and open it at a Y→X arc, keeping every other cycle. Closing the path and restoring the pack is injective. The surviving pack weight is half the original, and is counted by the path's complementary Hamilton count. This gives the (H−P0)/2 bound. No disjointness is asserted between the two constructions; the maximum is justified, the sum is not.

The unresolved whole-column band for a target capacity g is H−2g/3 < P0 < g/3. In particular the cut bound H alone is unconditional, but the bridge-induction target can be strictly bigger than H. These statements are about the single-run lower-bound network, not a decomposition or full Chan–Pak proof.
