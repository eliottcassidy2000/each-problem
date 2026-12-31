# Explicit Hamilton path and cycle bank for Paley prime powers, including nonprime orders

Source [oracle S12](https://github.com/eliottcassidy2000/math/commit/b499bdc3bebc850e32323c852388060536585e97) proposes the Paley construction as next regular fixed-path case. For q=p^e=3 mod 4, prime p, the natural arithmetic progression fails to be a Hamilton path for e>1 because its additive orbit has only p sites. The following gives a literal mixed-radix replacement without invoking Camion's theorem.

## Basis-carry construction
Use the Paley Cayley tournament on F_q: x->y iff y-x is a nonzero square. Choose an ordered F_p-basis (s_1,...,s_e) entirely of squares. Such a basis exists: every F_p-linear subspace is invariant under negation, and -1 is a nonsquare, so exactly half of its nonzero elements are squares. More precisely there are (q-p^j)/2 allowable choices for s_(j+1) after an independent j-tuple. Define b_i=s_i-s_(i-1), s_0=0; the triangular change of basis is invertible. List the q sites
```
x(N) = u + sum_{i=1}^e a_i(N) b_i,  0<=N<q,
N = sum_{i=1}^e a_i(N) p^(i-1),   0<=a_i<p,
```
for any starting translation u. The sites are distinct because the b_i form a basis. In an increment whose carry reaches digit j, every lower digit changes from p-1 to 0, contributing +b_i in F_p, and digit j contributes +b_j. Thus the difference is precisely s_j, a square. The closing increment from N=q-1 to N=0 is also s_e, a square. Hence this is a directed Hamilton cycle and in particular a Hamilton path whose labels may be reversed to fit the archived descending spine.

The Paley tournament is regular because half the nonzero field elements are squares, hence outdegree (q-1)/2. The explicit Hamilton cycle also proves strong connectivity. At q=3 the recipe is the directed triangle. For arbitrary odd order not of Paley type the cyclic interval orientation already gives the regular fixed-path criterion; Paley is a particular family, not a necessary congruence for regularity.

## Exact size of this constructive bank
Ordered square bases number
```
2^(-e) product_{j=0}^{e-1}(q-p^j) = |GL(e,p)|/2^e.
```
The rooted Hamilton lists are all distinct: their first vertex recovers u, and the first carry of depth j recovers s_j from the successive difference. Hence there are q|GL(e,p)|/2^e lists.

As cyclic directed Hamilton cycles, the exact cardinality of THIS bank is
```
(q/p) * |GL(e,p)|/2^e.
```
For e=1 rotations by any of the p starting positions preserve the carry template. For e>=2 the successive differences have distinct frequencies: each s_j, j<e, occurs q/p^(j-1)-q/p^j times, and s_e occurs p times. These frequencies differ when p>=3, so a rotated list in the bank cannot permute the s_j. The s_e positions are equally spaced by p^(e-1); the only rotations preserving the template are multiples of p^(e-1), and each of the p such rotations does preserve it. Translation u may then change, but no alternative basis is possible. Thus each unrooted cycle appears exactly p times in the bank. No assertion this exhausts all Paley Hamilton cycles.

## Replay at actual prime power 27
Use F3[x]/(x^3-x-1); the polynomial has no root in F3, so is irreducible. Enumerate the thirteen squares, every ordered independent square basis, compute b_i and all 27 base-three digit lists, verify each successive difference (including closing edge) is a square. Then translate each list by all 27 field elements and canonicalize as a directed cycle by rotating to vertex 0. The resulting counts were:
```
square bases 1404
rooted lists 37908
unrooted directed cycles 12636
```
The explicit field replay agrees with both exact formulas.

## Crosswalk
- [S11 regular contiguous spine extension](https://github.com/eliottcassidy2000/each-problem/commit/788dcc3836f8b73d8e6219c4ac7f9577500cd24) shows why an actual directed endpoint seam matters, not merely regular scores.
- [Archive mixed-radix circuit dependence](https://github.com/eliottcassidy2000/math/commit/719c1252cd274492f40dc24a6aba4bfc7402cac0) keeps the carry coordinates, here turned into actual physical edges.
- [Archive Paley chirality](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md) distinguishes orientation from its converse; the basis is chosen from exactly one sign of each nonzero vector pair.
- [Lagrange prime-power critical group chart](https://github.com/eliottcassidy2000/each-problem/commit/cbc2e9346923c633cdd824671d5bf3d530290ec5) keeps additive generators rather than assuming one cyclic primitive direction. Our basis-carry method works in the elementary abelian group even when every individual additive step has small order.

Status: constructive Hamilton cycle family and exact cardinality for every Paley prime power q=3 mod4. Not an exact total Hamilton count or full Chan-Pak proof.
