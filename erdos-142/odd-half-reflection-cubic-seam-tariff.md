# A cubic seam tariff from distinct triple sums

This extends the [odd-half reflection graph](https://github.com/eliottcassidy2000/each-problem/commit/95d887e259302191480625ce68ab5a96e108de74). In an interval [0,2m), m odd, let C be the residues with both lifts occupied and U those with one. Any AP-free lift has U disjoint from F=2C−C, and the graph on U joining x,z when their modular midpoint lies in C must be bipartite (color by the actual integer lift parity).

## One independent triangle for every triple of doubled residues

Call C a B_h set if sums of h elements, allowing repetition, distinguish the unordered multisets in Z/m. Nonempty B_h implies B_j for j≤h by padding. If C is B₃, each distinct a,b,c in C gives the reflected triangle with vertex set

    {a+b−c, a+c−b, b+c−a}.

The three midpoints are a,b,c. Every vertex is outside F: otherwise a+b−c=2x−y gives the forbidden multiset equality {a,b,y}={c,x,x}; distinct a,b,c make that equality impossible. The signed labels (unordered positive pair, distinct negative entry) are all injective: equality a+b−c=a'+b'−c' implies {a,b,c'}={a',b',c}; if c≠c', there is no c on the left, and if c=c' the positive pairs must agree. Thus all binom(|C|,3) triangles are vertex-disjoint. Also |F|=|C|²: a collision 2a−b=2c−d would give {a,a,d}={c,c,b}, forcing a=c and then b=d.

Hence if |C|=s, an AP-free lift with that prescribed doubled core has

    |A| ≤ 2s + m − s² − binom(s,3).

The cubic term is genuinely additional to discarding F. If C is B₄, the graph on just these signed labels is exactly the disjoint union of the triangles. In fact an edge between a+b−c and e+f−g would give {a,b,e,f}={c,g,d,d} for the doubled midpoint d. Because c avoids a,b and g avoids e,f, the equality forces distinct c,g to lie in the opposite positive pair, and the two remaining positive entries both equal d. The two vertices therefore come from the same triple {c,g,d}. On this restricted candidate bank, deleting one vertex per triple is sufficient as well as necessary for the centered-only condition. It is not asserted sufficient to avoid progressions centered over single residues.

## Stable estimate when exact uniqueness fails

Let D count ordered pairs of *distinct unordered triple multisets* from C with equal sum (each multiset itself may contain repeated entries). For arbitrary C discard every signed label that either collides with F or equals a second, distinct signed label. A collision of the first type yields an ordered nontrivial equal-sum pair ({a,b,y},{c,x,x}); after fixing the pair, at most 9 choices for y and c recover the first label. The second type yields ({a,b,c'},{a',b',c}); at most 9 choices for c',c recover its first label. Neither reported multiset equality could have been trivial for the specified distinct labels. Thus at most 18D labels are discarded, leaving at least max(0,binom(s,3)−18D) intact vertex-disjoint triangles in the available graph. In particular the general bound is

    |A| ≤ 2s + m − |2C−C| − max(0,binom(s,3)−18D).

This counts actual named triangles, not the total number of graph edges or a union-bound estimate for colorings.

## A linear-size seam debt in a concrete infinite family

For each prime p≥5, set B=3p and encode t∈{0,…,p−1} by the integer t+B(t² mod p)+B²(t³ mod p), taking least nonnegative residues for the digits. Take m to be the least odd integer greater than 3(p−1)(1+B+B²). Equality of triple sums mod m is then equality of integers and there is no base-B carry. Their first three power sums in F_p agree. Newton's identities (2 and 3 are units) recover the monic cubic, so recover the multiset. This is a literal B₃ doubled core of size p. The extra seam debt binom(p,3) alone is (1/162+o(1))m. This is an obstruction to completing that prescribed core, not a claim that actual extremizers have a B₃ overlap.

Direct checks for C={1,5,25,…,5^(s−1)}, odd m=4·5^(s−1)+1, at s=3,…,7 found precisely binom(s,3) triangle components on the signed bank and |F|=s². These are B₄ by carry-free base-five addition.

The prior peer carry guard [kept the boundary parity instead of its scalar sum](https://github.com/eliottcassidy2000/each-problem/commit/5fbdddce5ed8779f93e1348e1673f2808c4b5555), the same choice used for the reflected midpoint. Three archive lenses here are [unsummed marked Ferrers pairings](https://github.com/eliottcassidy2000/math/commit/54039b08648f29cd42ec19f12b914baaaed0b003), [remote triangle matching](https://github.com/eliottcassidy2000/math/commit/2428948b41c13bf572a1641b7934eda7756ce418), and [a joint equation invisible to proper faces](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd). The next proof obligation is a bound for the overlap's equal-triple-sum collisions in actual near-extremizers, or a different mechanism for high-collision overlaps. The two signed means and the fixed-length asymptotic remain open.
