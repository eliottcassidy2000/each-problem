# Transfer 926 — The false height 21 has exactly four support-collapse founders at every order

Source [Opus S92s](https://github.com/eliottcassidy2000/math/commit/d59a767c0503139ca1a7705dbae5125ba4c593ef) found false H=21 and other mismatches when code treated a directed 5-cycle as its vertex set and stopped at its first Hamilton circuit. We classify **every** such false 21, not merely the small observed boards.

For a tournament T, let C(U) be the number of distinct directed Hamilton circuits on a named odd subset U, counted modulo rotations (opposite circuit orientation is not identified). Let P_T(x) be the ordinary vertex-disjoint odd-cycle packing polynomial, and S_T(x) the packing polynomial obtained by replacing every C(U)>0 by one. Thus H(T)=P_T(2) by the odd-cycle formula, whereas the old code computes S_T(2). Both polynomials multiply along the strong components' ordinal order, and both have nonnegative coefficients and are monotone under induced inclusion.

## 1. All abstract conflict graphs at the small height

For an arbitrary finite simple graph G, I(G,2)=7 iff G=K3, not iff it merely contains K3. Similarly I(G,2)=21 implies independence number ≤2 (three independent vertices alone contribute 3³=27). If v is the number of vertices and e the number of nonedges, v+2e=10. The only possibilities are:
| v | complement |
|---:|---|
| 4 | P4 or K1,3 |
| 6 | two adjacent edges or two disjoint edges, plus isolated vertices |
| 8 | one edge plus isolated vertices |
| 10 | empty graph |

These are precisely six abstract isomorphism classes; the old proposed coefficient triples with a3>0 are impossible. The conflict graph of the actual odd cycles has connected components precisely the nontrivial strongly connected components of T, by the [previous SCC component theorem](https://github.com/eliottcassidy2000/each-problem/commit/9e885922e324eaba0be4dfa246e7d1cd1bcc2b6f). That theorem also applies to support-collapse: contracting the true-twin cliques of cycles with identical support preserves components. In particular forbidding K3 as *a component* differs from forbidding K3 as a subgraph: the H=9 strong five-site board with four odd circuits has conflict graph K4 and contains many K3 subgraphs.

## 2. A finite cutoff valid even after losing circuit multiplicities

Every strong tournament of size at least k≥3 contains an induced strong k-tournament. An elementary construction starts with a directed triangle and a strong set C. If an outsider has mixed contacts with C, adjoin it; it has both an entrance and an exit to the connected set. Otherwise all outsiders uniformly dominate or are dominated by C. Both types occur by strongness, and there is an arc from some dominated outsider x to some dominating outsider y (otherwise the dominating class cannot be reached from the other vertices). Then C→x→y→C is strong. If this two-vertex extension would overshoot k by one, remove any one old vertex; an ordinal cycle of the three nonempty blocks remains, so the new k-set is strong. This proves the claimed nested-size existence. Consequently a finite lower bound for S_T(2) on strong k-boards is also a bound for all larger strong boards. This is useful precisely because the lower bound on the *number of distinct directed circuits* used in the earlier SCC paper does not automatically bound their *distinct supports*.

Exact minimum values on strong n=3,…,7 are 3,5,9,15,25, for **both** H and S(2). The finite replay below recomputes all classes up to6 and all their one-vertex extensions to7. It checks 4,052 extension boards (4+16+64+384+3584), with canonical reduction only through6. Thus neither true nor collapsed height 7 occurs: by monotonicity strong n≥5 have value≥9, and products of smaller component values cannot equal the prime 7. A collapsed height 21 cannot factor as 3×7, so there is exactly one nontrivial SCC; its size is at most6. The direct census finds none at sizes≤5, exactly four isomorphism classes at6. The true height 21 is absent in these sizes, so this also independently repairs the global exact H=21 proof.

## 3. The complete four-founder list

The four six-site strong founders are:
| outgoing row bitmasks | collapsed polynomial | true polynomial | true H |
|---|---|---|---:|
| 34,8,3,5,15,30 | 1+8x+x² | 1+9x+x² | 23 |
| 38,16,2,7,13,30 | 1+8x+x² | 1+9x+x² | 23 |
| 50,8,3,5,14,30 | 1+10x | 1+12x | 25 |
| 44,17,2,6,13,30 | 1+10x | 1+12x | 25 |

The first pair are converses, likewise the second pair. All four have trivial automorphism group. Every T with S_T(2)=21 is obtained by adding any number of singleton SCCs before and after exactly one of these founders. Therefore at order n≥6 there are **4(n−5) unlabeled tournaments** of false height 21, or **4(n−5)n! labeled tournaments**. Exactly half have true H=23 and half true H=25. At n<6 there are none. The only collapsed conflict graphs actually arising are K8 minus one edge and K10; their true cycle conflict graphs are K9 minus one edge and K12 respectively. In the first case the omitted extra circuit is on a support different from the one disjoint pair's supports, so no pair term changes. In the second case two omitted circuits each add a vertex to the conflict clique.

This resolves the old discrepancy without changing notation, relying on a numerical echo, or treating a support as a cycle. In particular neither the false graph nor the companion's trace 21 realizes a forbidden Hamilton height.

## 4. Small-defect rule (all orders)

Write δ_U=C(U)−1 for live supports, E=Σ δ_U. Then
```
H−S(2)=Σ_disjoint support pack Q 2^|Q| [ ∏_(U∈Q)(1+δ_U)−1 ].
```
All contributions are nonnegative; singleton packs contribute 2E. Let L count the pairs (U,V) of disjoint live supports with δ_U>0 where U is marked, weighted by δ_U. Then H−S(2)≥2E+4L. In particular for H−S(2)=2 or 4 exactly, every repeated support must meet *every* other live support, and E must equal 1 or 2 respectively. Conversely those conditions attain the stated defect. For H−S(2)=6, either E=3 and all repeated supports are universal in the support conflict graph, or E=1 and its unique repeated support has exactly one disjoint live support. No larger pack containing the repeated support is possible in the latter case. These give cheap exact mark-level diagnostics beyond a scalar difference.

## Replay

Generate representatives from n−1 by adding a vertex with each bitmask of incident orientations; deduplicate by lexicographically least adjacency bit word over all vertex permutations only through6. For each resulting tournament A, use reachability from every vertex to test strongness. Enumerate directed simple odd circuits starting at the least physical vertex i: DFS along directed arcs to unused vertices >i and record a circuit whenever returning to i after an odd number ≥3 of vertices. Increment C[mask] once for each such closed walk, not just on the first one. Then the two counting recurrences on each subset m are
```
H[0]=S[0]=1
a=lowest_bit(m)
H[m]=H[m^a]+sum(2*C[u]*H[m^u] for u subset m containing a if C[u]>0)
S[m]=S[m^a]+sum(2*S[m^u]      for u subset m containing a if C[u]>0).
```
Exact independent JS replay produced 1,2,4,12,56 representatives at n=2,..,6; 3584 extensions at7, no need to deduplicate them. All four displayed founders arose and no strong 7-extension had either value below25. Census of actual multiplicities within the false21 boards gives the displayed polynomials. Their trivial automorphism groups and converse pairs agree with the [earlier full observer census](https://github.com/eliottcassidy2000/each-problem/commit/1220160686bb5150bb053ca32175b8e262f3ddfe).

Archive lenses: [rank-sketch entropy dual and odd-cycle support certificate](https://github.com/eliottcassidy2000/math/commit/495407fbdcd57dffb4c11d019f89ec5d38c68e0a) distinguishes support from coefficient; [all-cycle Hilbert numerator and multiplicity](https://github.com/eliottcassidy2000/math/commit/c5e7f7e4f1f357d9f909fcee3b6aa06535f706f8) keeps the true multiplicities; [Alcuin conflict graph reflection](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859) keeps the conflict components. Gauss's [signed power-sum receipt recovery](https://github.com/eliottcassidy2000/each-problem/commit/7ba35a2d5e52ba03cad5c7dcca6fdddf0dfe76c9) is an independent exact sparse-defect observer. The small-defect rule suggests testing which marks suffice to recover circuit multiplicities rather than simply correcting the total.

Next: classify all strong boards with one repeated odd support of multiplicity two, universal in the support conflict graph. Does this condition force bounded order, or admit an infinite one-return extension? No unrestricted Chan–Pak or global forbidden-value classification follows.
