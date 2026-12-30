# One neutral outside vertex: sharp near-maximal triangle-flip gap

This extends Shannon's [maximal triangle flip dyadic law](https://github.com/eliottcassidy2000/each-problem/commit/34a2bd0213a6dceda67ab57d55acaa6a25496df9). Let u→v be the arc to reverse, R the outside tournament on m vertices. Assume m−1 outside vertices form triangles v→w→u, and the single remaining x is neutral, say u→x and v→x. The dual neutral case follows by global converse and endpoint interchange. For m≥2 the reversal destroys m−1 triangles and creates none.

Use H(S) for Hamilton paths on R[S], with H(empty)=1; E_x(S), B_x(S) for those ending/starting at x (zero if x absent). Let Δ be H_before−H_after. Only paths using the flipped arc consecutively can differ; all other paths cancel exactly. With u v consecutive, choose S before the two-site block and R\S after. The prefix is unrestricted except it cannot end at x (x does not beat u); the suffix is unrestricted because v beats every outside vertex. With v u consecutive after the flip, the prefix must be empty (no outside vertex beats v), and the suffix must start at x (only x is beaten by u). Therefore the exact named correction is

    Δ = Σ_{S⊂R} H(S)H(R\S)
        − Σ_{S⊂R, x∈S} E_x(S) H(R\S)
        − B_x(R).

The first term is precisely Shannon's all-order dyadic cycle-pack sum. The two marked endpoint corrections distinguish a neutral outsider from a generic removal of triangle mass.

## Sharp gap

For m≥2, Δ≥2^(m−1).

Consider partitions with x outside S. Every nonempty S not containing x contributes at least one by Rédei, giving 2^(m−1)−1. The empty S term after subtraction of B_x(R) is H(R)−B_x(R), nonnegative. If x is not a source of R, choose an in-neighbor y; the directed path y→x can be extended to a Hamilton path with y preceding x (insert other vertices one at a time into that path, by the usual tournament path insertion argument, preserving the relative order). Thus H(R)−B_x(R)≥1. If x is a source, this term is zero, but the S={x,y} prefix with any other y has one path x→y not ending at x, contributing at least one in the retained x-in-S part. This proves the bound.

If R is nontransitive and m≥4, pick a directed triangle. If it excludes x, select it as nonempty S; if it contains x, select its nonempty complement as S. Either way one of the already-counted nonempty S not containing x contributes at least three instead of one. The same strictness holds at m=3 when R is the triangle: H(R)−B_x(R)=3−1=2. Therefore equality forces R transitive (m=2 automatically).

For transitive R, order its vertices from source to sink and let k be x's position. The endpoint sum is 2^(k−1), and B_x(R)=1 iff k=1. Thus

    Δ = 2^m−2^(k−1)−1[k=1].

For m≥3 equality occurs exactly when x is the sink (k=m); at m=2 both positions achieve equality. For m=1 the formula gives zero, and the triangle-change count is zero. The result is sharp at every m≥2.

This is the maximal-minus-one *neutral* sector, not the case where one triangle is created and m−1 destroyed (net m−2). The two endpoint conditions can be retained for that case too, but the positivity bound above need not hold there. No unrestricted arc-flip spectrum or Chan–Pak proof.
