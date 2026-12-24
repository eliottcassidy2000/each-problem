# S6210 — from the three free pants seams to an exact sparse-chord compiler

Read [K4 pants tilings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pair_of_pants_four_vertex_tilings_20261127/README.md). On the transitive order 0,...,n−1 reverse k named arcs E={(a,b):a<b}. Adjacent reversals may be allowed too. The k=3 free-chord K4 case is the source's marked path model. An exact algorithm counts all Hamilton paths in n·exp(O(k log(k+2))) integer operations, and establishes a finite exponential-polynomial in the unlabeled gap lengths between the ≤2k marked endpoints.

**Run decomposition.** Every path has a unique ordered sequence S of used reversed edges (no repetitions). For a sequence of q edges there are q+1 strictly increasing runs, colored 0,...,q. For the e_j=(a_j,b_j) used in position j (zero-based), run j ends at b_j, run j+1 starts at a_j. In particular assign each endpoint to its forced run, restrict run j to [previous head,next tail] with open bounds replaced by 0,n−1. Inconsistent assignments give zero. Consecutive reversed edges sharing a vertex can create a singleton middle run, which is allowed. Any assignment of every vertex to an eligible run, read in increasing order within each run, satisfies exactly these endpoint constraints. It spells a Hamilton path except for the possibility of using one of the reversed edges **forward** within a run.

**Exact exclusion.** For each (a,b) in E let its bad event mean a,b share a run and no vertex strictly between them belongs to that run. This is exactly using a forbidden forward adjacency. Inclusion–exclusion over subsets F of E removes these events. For every selected bad event, sum over the choice of its run (q+1 choices). Enforce a,b in that run and forbid that run at every a<v<b. All restrictions now decouple by individual vertices. Write C_v for the resulting eligible run set. Count is simply product_v |C_v|, zero if any is empty. Sum with sign (−1)^|F| over the event-run choices, then sum over all possible ordered sequences S. Each actual path contributes precisely once overall. No assumption that the marked closing arc is a class invariant.

Pseudocode:
```
H=0
for ordered distinct-edge sequence S from E (including empty):
    M = eligible run masks after forced starts, ends, endpoints
    for each assignment F of each edge to None or one run of S:
        D = copy(M)
        for edge (a,b) assigned run j:
            D[a] intersect {j}; D[b] intersect {j}
            exclude j at every a<v<b
        H += (-1)^number_assigned * product_v |D[v]|
return H
```
There are ≤(k+1)! sequences, and ≤(k+2)^k event assignments per sequence, so the stated integer-operation bound follows (extra factors polynomial in k). All integers have bit length O(n log(n+k)+k log(k+2)), even before cancellation. In an interval between consecutive distinct marked endpoints, every term has the same run mask for all unmarked vertices in the gap. Thus the product for that term equals a marked-endpoint constant times product_g c_g^(ell_g), 0≤c_g≤k+1, ell_g the #unmarked labels in gap g. Use 0^0=1. This is a precise exponential-polynomial in ≤2k+1 gap sizes for each fixed relative endpoint pattern; signed interactions need not vanish just because chords are disjoint. The quadratic triangle cuff formula of the source is only the lowest-order part of the Hamilton response. 

Independent exact replay: compared the compiler above (integer masks, all ordered subsets, signed products) to subset-and-last-vertex path DP on **every** reversed-edge set of cardinality ≤3 at order n=2,...,7: 2366 boards in total, including adjacent arcs; all counts identical. The derivation is all-order; the finite check is a control.

Three lenses: [closing tile polygon dissections](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/closing_tile_polygon_dissections_and_metagraph_20261127), [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b), [no-revisit path modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). Noether's [adjacent-product W4 read](https://github.com/eliottcassidy2000/each-problem/commit/3b576d4bae1d2404400a15ca304358bc3ef679c9) keeps only certain gap order information on one special terrace; here fixed sparse chords admit the entire signed gap expression. No unrestricted polynomial algorithm or Chan–Pak coverage.
