# Two-deletion universality of disjoint triangle pairs in doubly regular tournaments

Source: [KPS s39b](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-090-from-kind-pasteur-2026-03-08-kind-pasteur-s39b-trace-formu.md). The archived correction correctly rejects a connection set containing both 3 and 8 mod 11. The conference identity is shared by **all** doubly regular tournaments, not a characterization of Paley among them.

Let n=4t+3, λ=t+1, c=n(n²−1)/24, d=(n²−1)/8. All DRTs have c cyclic triangles, d through a vertex, λ through an unordered edge. For T with two named sites u,v deleted, the disjoint directed triangle pair count is

    choose(c−2d+λ,2)
    −(n−2−λ)choose(d−2λ,2)−λ choose(d−2λ+1,2)
    +choose(n−2,2)choose(λ,2)−2(d−λ)(λ−1)+choose(λ,2).

In particular it depends neither on the DRT nor the named pair.

Proof. The archive's alpha2 formula is inclusion-exclusion: subtract intersecting pairs at each vertex, then add the pairs sharing an edge. After deletion the triangle count is c−2d+λ. Of the surviving vertices exactly λ lie in a cyclic triple with both deleted sites, yielding incidence d−2λ+1; all others have d−2λ. An edge of the surviving board loses one incident triangle for each of u,v with which it formed a cycle. The number of lost incidences is 2(d−λ), and each first loss subtracts λ−1 from the edge intersection count. A double loss gets a correction +1. Its multiplicity is g, the number of arcs A→B, where A is the set of common outneighbors of u,v and B their common inneighbors.

Here is the key uniformity: assume u→v. The remaining mixed classes C={u→x→v}, D={v→x→u} have sizes t,t+1; A,B each have size t. For any x in A, the number of its outgoing arcs in A∪C equals t by the DRT common-out condition for x,u; similarly the number in A∪D equals t. Its total outdegree is 2t+1 and it loses to u,v. Thus its outgoing count in B is exactly 1 plus its outgoing count in A. Summing gives g=t+choose(t,2)=choose(λ,2), independently of the internal tournament on A. This proves the expression.

For a single deletion, the analogue is choose(c−d,2)−(n−1)choose(d−λ,2)+choose(n−1,2)choose(λ,2)−d(λ−1).

## Exact replay

Enumerated all cyclic triples and all disjoint pairs in every two-site deletion of Paley 7,11,19 and doubled skew conference constructions of orders 15,23. For a skew conference matrix C of order m with C²=−(m−1)I, the matrix [[C,C+I],[C−I,−C]] has square −(2m−1)I. Normalize its first row to +1 off the diagonal and remove first row and column to obtain a DRT. Results:
[
  {
    "n": 7,
    "hist": {
      "1": 21
    },
    "diff": 0,
    "pairs": 21,
    "c": 14,
    "d": 6,
    "lambda": 2
  },
  {
    "n": 11,
    "hist": {
      "3": 55
    },
    "diff": 0,
    "pairs": 55,
    "c": 55,
    "d": 15,
    "lambda": 3
  },
  {
    "n": 19,
    "hist": {
      "10": 171
    },
    "diff": 0,
    "pairs": 171,
    "c": 285,
    "d": 45,
    "lambda": 5
  },
  {
    "n": 15,
    "hist": {
      "6": 105
    },
    "diff": 0,
    "pairs": 105,
    "c": 140,
    "d": 28,
    "lambda": 4
  },
  {
    "n": 23,
    "hist": {
      "15": 253
    },
    "diff": 0,
    "pairs": 253,
    "c": 506,
    "d": 66,
    "lambda": 6
  }
]

All 605 named pair checks matched. This shows that two marked deletions of the disjoint-pair statistic cannot separate DRTs, even if other named invariants do. Three deleted sites may access more than this common-neighbor balance. In the [relative rook bank](https://github.com/eliottcassidy2000/each-problem/commit/fd21ff872815e75cda63e19381a5743f34f77bdb) the corresponding distinction is between a fixed two-coordinate marginal and a joint state. This is a counting theorem, not a Hamilton extremizer or classification of all DRTs.
