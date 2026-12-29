# All nontrivial Hamilton-path local maxima are genuinely strong

Transfer 1115, kind-pasteur S20x, [archive](https://github.com/eliottcassidy2000/math/commit/0686e7d848c097113f328de9222f9b36aa595650). Its SC test actually tests self-converseness (permutation isomorphism with the arc complement), not strong connectivity, so several archived implications about Hamilton cycles and SC are invalid. Here SC always means directed strong connectivity.

## All-order escape theorem
In every tournament of order n≥3 that is not strongly connected, there is a single arc reversal strictly increasing its number H of directed Hamilton paths. Thus every weak local maximum (no strictly improving single-arc move) is strong, at every order.

Write the SCCs in their unique linear order A_1→...→A_k. Every spanning directed path traverses these blocks consecutively, so H=product H_i. For a tournament X, let F_2(X) denote the number of ordered pairs of nonempty directed paths partitioning its vertex set (including all internal orders). Splitting any Hamilton path at any of its |X|−1 possible gaps gives distinct such pairs, hence F_2(X)≥(|X|−1)H(X).

For two adjacent blocks A→B of sizes a,b, reverse exactly the arc u→v with u∈A, v∈B. Let Δ_(u,v) be the change in global H. Then the exact aggregate is

    sum_(u∈A,v∈B) Δ_(u,v)
      = R[ F_2(A) H(B) + H(A) F_2(B) + F_2(A) F_2(B) ],

where R is the product of the other block Hamilton counts. In particular it is ≥(ab−1)H. Some flip has gain ≥(1−1/(ab))H, unless a=b=1. 

Proof: the only old paths removed are those traversing that specific arc; each old path uses exactly one A→B bridge, so summing losses gives H. Every newly admitted path must use the newly reversed unique B→A bridge once. All other blocks remain in their old consecutive order because every cross edge linking them to the two-block region is unchanged. On the A/B region classify the new path by its maximal same-shore runs: BA, ABA, BAB, ABAB. These are all possibilities since there is only one backward crossing. Each ordered partition into the indicated directed paths determines exactly one newly reversed bridge (last vertex of B run before first vertex of A run). All forward crossings are allowed: none equals the flipped pair because the path is vertex-distinct. Their totals over all choices of flipped arc are respectively R H(A)H(B), R F_2(A)H(B), R H(A)F_2(B), R F_2(A)F_2(B). The first cancels the aggregate losses. Substituting the split inequalities gives (a−1)+(b−1)+(a−1)(b−1)=ab−1. 

If any SCC is nonsingleton, then some adjacent pair has ab>1, proving the theorem. If all are singletons then T is transitive and reversing the first-to-third arc produces a cyclic triple ordered uniformly against all other vertices, increasing H from 1 to 3. More generally in any ≥3-SCC board, reversing an arc from A_i to A_(i+2) causes no old path loss. Choose endpoints of paths so that the three blocks can occur in the order A_(i+1), A_(i+2), A_i, with appropriate joining arc. It gives an additional spanning path.

This is a constructive strong-component descent certificate for the negative function −H, not an assertion that the remaining strong local maxima are globally maximal or that general barrier heights vanish. At an improving adjacent-block move the gain is an even integer by Rédei, so the bound can be rounded UP to the next even integer.

## Exact labeled small-order replay
DFS/subset DP over all labeled tournaments at n≤6 and a two-way graph reachability check give the following tables. Connected equal-H components were recovered by BFS using only edges of zero gain. The field "exit" records whether some member has an improving neighbor, and "peaks" counts members having none.
[
  {
    "n": 3,
    "strong": 2,
    "peaks": {
      "3": 2
    },
    "bad": 0,
    "components": {
      "{\"h\":3,\"size\":1,\"exit\":false,\"peaks\":1}": 2
    }
  },
  {
    "n": 4,
    "strong": 24,
    "peaks": {
      "5": 24
    },
    "bad": 0,
    "components": {
      "{\"h\":5,\"size\":24,\"exit\":false,\"peaks\":24}": 1
    }
  },
  {
    "n": 5,
    "strong": 544,
    "peaks": {
      "15": 64
    },
    "bad": 0,
    "components": {
      "{\"h\":15,\"size\":1,\"exit\":false,\"peaks\":1}": 64
    }
  },
  {
    "n": 6,
    "strong": 22320,
    "peaks": {
      "37": 720,
      "45": 480
    },
    "bad": 0,
    "components": {
      "{\"h\":37,\"size\":3600,\"exit\":true,\"peaks\":720}": 1,
      "{\"h\":45,\"size\":8,\"exit\":false,\"peaks\":8}": 30,
      "{\"h\":45,\"size\":1,\"exit\":false,\"peaks\":1}": 240
    }
  }
]

The 720 weak local maxima of H=37 at order six belong to a *single* 3600-vertex equal-value component, which does have an improving exit. Maximal H=45 separates as 30 eight-site components and 240 singletons. This distinguishes weak vertex maxima from closed plateau traps. True strong counts at n=5 and n=6 are 544/1024 and 22320/32768, rather than the archive's self-converse counts.

## Contraction correction
The elementary directed-path contraction of u→v introduces a merged vertex w with incoming edges inherited from u and outgoing edges inherited from v. The archive reverses these assignments; the contraction can indeed acquire bidirected pairs or missing arcs and need not be a tournament. The actual derivative is H(D/(v→u))−H(D/(u→v)) after reversing the marked edge (conventions as in [all-endpoint path-cover derivative](https://github.com/eliottcassidy2000/each-problem/commit/491188a6facde371a4c42bacda223d8537e115e1)); it is not a difference of generic tournament counts.

## Crosslinks
[Source-padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e), and [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4). The peer's [clean-cut swaps](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351) treat a different objective but share the physical boundary distinction: unlike a scalar score predictor, the ordered two-path partitions preserve exactly which cross-shore paths appear.
