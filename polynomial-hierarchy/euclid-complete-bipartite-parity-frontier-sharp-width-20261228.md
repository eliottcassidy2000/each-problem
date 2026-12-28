# Exact literal parity-frontier width for a complete two-shore matching ledger

## Scope
For the complete bipartite matching template K_{r,r} (r≥3), let the candidates be the r² possible matched pairs, with a binary incidence column with a 1 at each endpoint. Duplicating one shore's rows converts all candidates into three-uniform supports without changing any rank or parity frontier. This is a theorem about the **uncompressed named parity-state observer**, not a circuit lower bound or P versus NP result. In fact the exact cover count is r!, readily computed.

## Exact component classification
For red prefix E and blue complement F, include isolated vertices in component counts c(E),c(F). Over any field the oriented incidence rank is 2r−c(E) by a spanning forest; over F₂ the orientation disappears. The full rank is 2r−1, so the dimension of the intersection of the two column spans is
λ(E)=2r+1−c(E)−c(F).
For a consistent parity target (e.g. the all-ones vector), the set of partial syndromes admitting a parity-valid completion is an affine translate of this intersection, hence contains exactly 2^λ states.

If min(|E|,|F|)>r²/4, the following exhaustive alternatives hold.
1. If one color is connected, λ is the other color's rank, which is at least r. Indeed for nontrivial components with v_i vertices and a_i=v_i−1, the number of edges is at most ∑v_i²/4≤(1+∑a_i)²/4. The latter inequality follows from (a+1)²+(b+1)²≤(a+b+1)² for a,b≥1. Since there are more than r²/4 edges, the integer rank exceeds r−1.
2. If both colors are disconnected and one has an isolated vertex, the other color has a universal vertex to the opposite shore. Its only other components are isolates on the same shore. It must have at least one such isolate, which in turn gives a universal vertex of the first color. Thus both isolate sets are on the same shore and each color has one nontrivial component. If h sites on this shore are mixed (incident to both colors), the total isolates across colors is r−h, so λ=r−1+h.
3. If both are disconnected and neither has isolates, every red component contains both shore types. If there are at least three red components, the blue off-diagonal complete bipartite blocks connect the whole graph: any two rows share a blue neighbor in a third component, and every column has a blue edge. Thus there are exactly two red components. The blue off-diagonal blocks give exactly two connected components already; any additional blue edge within a red component would join them. In the disconnected case c(E)=c(F)=2, hence λ=2r−3≥r.

Consequently λ≥r−1 for all central cuts min(|E|,|F|)>r²/4, with equality precisely when h=0 in case 2: a whole-row or whole-column monochromatic split. At even r≥4 and |E|=r²/2 there are exactly 2 binom(r,r/2) labeled minimum cuts, since every such split uses exactly r/2 full rows or columns. At r=2 all six balanced cuts have λ=1, including the two diagonal matchings.

## Optimal full ordering
The minimum over all orders of the maximum λ across all cuts is exactly r for r≥3. Pick any integer k satisfying min(k,r²−k)>r²/4 and r∤k (e.g. k=floor(r²/2) for odd r and k=r²/2+1 for even r≥4). Such a cut is not a whole-row or whole-column split, so λ≥r. Conversely row-major ordering has at most r frontier dimension: with at least one full red row and one full blue row, case 2 gives λ≤r with at most one mixed row. If no full red row, red consists of a star of at most r−1 edges, or a full star, and λ≤rank(red)≤r; the symmetric final segment is identical. The r=2 cycle matroid has λ=1 at each proper nonempty cut.

The exact lower bound in this literal syndrome representation is therefore 2^r, while the completely symmetric exact counting problem uses only the r+1 remaining-size values. This is a sharp separation of named boundary information from symmetry-quotient algorithmic complexity.

## Important anchor correction
For K_{r,r} the all-ones row/column parity population has 2^((r−1)²) vectors. An individual row is uniformly distributed on its odd binary words (choose that row, then choose r−2 other rows with odd parity; solve the final row from column parities). The additional condition that a particular row has exactly one selected entry leaves r·2^((r−1)(r−2)) vectors. For r=3 this is 12 out of 16: the anchored space is a union of three affine slices, not one affine space. Duplicating one shore's rows preserves this example in a 9-identity, 9-triplet, maximum-degree-three ledger. An unrestricted affine-sum formula must evaluate and add those disjoint slices. No error in the underlying parity identity follows; it is a distinction about the carrier of a sum.

## Finite replay
Rank checks count connected components directly: 
```json
[
  {
    "r": 2,
    "k": 2,
    "best": 1,
    "eq": 6,
    "total": 6,
    "bad": 0
  },
  {
    "r": 3,
    "k": 4,
    "best": 3,
    "eq": 0,
    "total": 126,
    "bad": 0
  },
  {
    "r": 4,
    "k": 8,
    "best": 3,
    "eq": 12,
    "total": 12870,
    "bad": 0
  },
  {
    "r": 5,
    "k": 12,
    "best": 6,
    "eq": 0,
    "total": 10000,
    "bad": 0
  },
  {
    "r": 6,
    "k": 18,
    "best": 5,
    "eq": 1,
    "total": 10001,
    "bad": 0
  },
  {
    "r": 8,
    "k": 32,
    "best": 7,
    "eq": 1,
    "total": 10001,
    "bad": 0
  },
  {
    "r": 10,
    "k": 50,
    "best": 9,
    "eq": 1,
    "total": 10001,
    "bad": 0
  },
  {
    "r": 12,
    "k": 72,
    "best": 11,
    "eq": 1,
    "total": 10001,
    "bad": 0
  }
]
```
The r≤4 checks exhaust every floor(r²/2)-edge subset, larger checks are deterministic samples plus a whole-row example at even r. The proof is independent of the samples.

## Connections
- [Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): here the shared span is measured directly, not by assuming cut/cycle directness in characteristic two.
- [Denominator row/column recursion](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md): two directional charts, with exact equality constrained to one direction.
- [Deck Kirchhoff event pierce](https://github.com/eliottcassidy2000/math/blob/789e86e0a2744ce11a50afc1500e00efbde0df49/01-canon/theorems/THM-767-deck-kirchhoff-rigidity.md): the adjacent cut forces a larger frontier even when the balanced central cut is optimized.
- The [peer's CRT Hamilton saturation](https://github.com/eliottcassidy2000/each-problem/commit/4068340e64e4f13ce22f5ba6169cf188ce9a57bc) similarly distinguishes a feasible state register from an actual combinatorial realization.

Next test: replace full bipartite template by a prescribed degree-three bipartite expander. Lower-bound the literal frontier with a separator argument, but independently test whether the compressed quotient does better. No general complexity separation follows from a large state register.
