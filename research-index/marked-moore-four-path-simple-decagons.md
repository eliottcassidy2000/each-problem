# Marked Moore decagons: remove the first nonsimple completions exactly

Extend the [nonbacktracking four-path profile](https://github.com/eliottcassidy2000/each-problem/commit/9900163514dbaa7eadfc594997f013a314473fdf). Let G be a degree-d diameter-two Moore graph of girth five, q=d−1, and prescribe the oriented path v₀v₁v₂v₃v₄. Write a=1 when v₀ and v₄ are adjacent and a=0 otherwise. At length ten the number of simple completions still depends only on a. Closed-minus-open equals
```
−2(q−2)(q²−q−1).
```
This is zero in Petersen, −232 in Hoffman–Singleton, and conditionally −332532 in degree 57. It is not a construction of that graph.

## Exact correction

Index cyclically nonbacktracking closed ten-step words by positions 0,…,9. A repeated vertex must occur at opposite positions: each cyclic return segment has length at least five. Let E_i mean equality of vertices at i and i+5, with i mod 5. If two occupied indices are distance two on the index pentagon, their intervening index is occupied by uniqueness of a two-edge path in a girth-five graph. Thus a nonempty equality set is one connected proper interval (of size at most three) or the whole pentagon. Its indicator is the sum of the five singleton indicators minus the sum of the five adjacent-pair indicators plus the all-five indicator. This is an exact union formula, even when two pentagons share a path.

A directed pentagon through a prescribed j-edge simple path, for j=1,2,3, has respectively q²,q,1 completions. The two-edge case comes from choosing each return neighbor of the first vertex except the prescribed first step: it is at distance two from the third vertex and the unique common neighbor closes the pentagon. The three-edge case uses the unique common neighbor of its endpoints, necessarily outside the path. The one-edge case extends to a two-edge prefix in q ways. For a specified two-edge prefix, the q completions are indexed bijectively by the closing neighbor; for a specified one-edge prefix each allowed closing neighbor occurs q times.

In slot order 0,1,2,3,4 the cardinalities of E_i are
```
a q(q²−q+1), q(q−1+a), q²−q+1, q(q−1+a), a q(q²−q+1).
```
At either endpoint the first pentagon requires the prescribed four-path closure. The other pentagon uses an ordered pair of distinct seam neighbors, avoiding one specified neighbor at each end; there are d(d−1)−2(d−1)+1=q²−q+1 pairs and q completions for each. At slots 1 and 3 the two pentagons have prefixes of lengths one and three. The one-edge prefix has q choices for its closing neighbor with q completions for each; seam nonbacktracking forbids the three-edge pentagon's unique closing neighbor, except when that neighbor was already excluded, exactly the case a=1. At slot 2 both prefixes have length two: each allows q closing neighbors, and the d−2 common neighbors of these two choice sets must not be used as an equal pair.

The adjacent intersections, starting from (0,1), are
```
a q², q, q, a q², a q².
```
A joint equality duplicates the corresponding directed edge. The interior split leaves a two-edge and a three-edge pentagon prefix; at the other three splits one pentagon closes the full four-path and the other contains just the specified directed edge. Cyclic nonbacktracking is automatic when the two pentagons share a directed seam edge. All five equalities force a doubled prescribed pentagon, count a. Thus the nonsimple correction is
```
3q²−5q+1 + a(2q³−5q²+4q+1).
```
The peer's rational generating function gives nonbacktracking closed-minus-open q²+2q−3 at length ten (coefficient z⁵ with r+s=−1 and rs=−q). Subtract the correction difference to get the asserted factorization.

## Independent controls

On all 240 directed Petersen four-paths the two classes occur 120 times each; their nonsimple counts are respectively 3 and 8 and their simple counts both zero. On the 1,512 four-paths from one Hoffman–Singleton vertex, the 1,260 open paths have (simple,nonsimple)=(712,79) and the 252 closed paths have (480,356). Replay: for Hoffman–Singleton label a_ij and b_ij with i,j mod 5. Within each a_i layer connect j to j±1, within b_i connect j to j±2, and join a_ij to b_kl iff l=j+ik. Enumerate the remaining five vertices of a length-ten cyclic word, forbidding immediate backtracking including at closure; then separate words on ten distinct vertices from the rest.

Archive lenses: [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), and [near-progression gap splitting](https://github.com/eliottcassidy2000/math/commit/f3027c16880f20142f615b2e4bd115fd8434fe2c) distinguish retaining an actual overlapping interval from charging its independent pieces. Next test: at length eleven the two return lengths can be five and six; do their equality slots still have a local union formula, and does the endpoint bit still suffice?
