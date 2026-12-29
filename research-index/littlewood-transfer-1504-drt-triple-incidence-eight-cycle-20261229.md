# Transfer 1504 — three-point five-cycle design and eight-cycle rigidity for every DRT

Source [Opus S24e odd cycle designs](https://github.com/eliottcassidy2000/math/commit/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81). The archived session log has the correct sign (cyclic triples get more five-cycles), but its output text reverses this sign and uses closed walks for length7+. We resolve the actual local incidence, extending from Paley to all doubly regular tournaments (DRTs), then close the next cycle length.

Let q≥7 be the order of a DRT, μ=(q−3)/4, λ=μ+1=(q+1)/4, b=q(q²−1)/24, r=(q²−1)/8. With adjacency A, off-diagonal entries A²_{xy} equal μ if x→y, λ otherwise. Diagonal A² entries vanish. Thus A²=μA+λAᵀ and A³=μ A²+λAAᵀ; AAᵀ has off-diagonal μ. Consequently A³_{xy}=μ²+μλ for a forward arc and 2μλ for a reverse arc.

## 1. Exact five-cycle triple incidence

For a marked three-vertex set S, let L(S) count directed simple five-cycles containing all three vertices, with multiplicity of distinct cycles on one support.

A cycle distributes its two unmarked vertices among the three cyclic gaps between named vertices in one of two ways: both in the same gap, or in two distinct gaps.

- Both in one gap: the three named vertices form a directed run x→y→z. The two outside vertices give a length-three walk z→a→b→x, counted by A³_{zx}. All such walks are simple (no loops or digons, distinct endpoints). They cannot use y, since y→z and x→y make z→y and y→x impossible.
- Split gaps: the unique direct named arc x→y is followed by y→a→z→b→x. The count is A²_{yz}A²_{zx}. Neither intermediate can equal the other named endpoint since y→x is false, and a=b would force opposite arcs at z. Thus the product counts exactly the valid cycles.

On a cyclic triple there are three directed runs, each with forward returning arc, and three direct-arc choices with both other named gaps forward. Therefore
L_cyc=3(μ²+μλ)+3μ²=6μ²+3μλ.
On a transitive triple, there is one directed run with reverse returning arc, and the three direct-arc choices have forward/reverse, reverse/forward, and reverse/reverse gap types. Therefore
L_trans=2μλ+2μλ+λ²=4μλ+λ².
The gap is
L_cyc−L_trans=(μ−1)(4μ+1)=(q−7)(q−2)/4.
Thus the five-cycle support multidesign is a 3-design exactly at q=7 among DRTs of order ≥7. The proof uses no 3-transitivity assumption.

## 2. Four-cycle incidence through pairs and triples

Every directed 4-cycle through an unordered pair x,y (orient x→y) uses either the adjacent marked arc (A³_{yx}=2μλ possibilities) or opposite positions (A²_{xy}A²_{yx}=μλ possibilities). All counted paths are simple, as above. Hence the pair incidence is L4=3μλ and vertex incidence r4=4c4/q. Through a cyclic triple the unmarked vertex can occupy each of three gaps: 3μ choices in total. Through a transitive triple, the two direct named arcs must form the unique directed run, leaving λ choices. A four-vertex tournament has at most one directed Hamilton cycle: fixing a directed 4-cycle, each distinct cyclic order reverses at least one of its four arcs.

## 3. Eigencount rigidity through length eight

Let W_k=tr(A^k), c_k=number of simple directed k-cycles. The [seven-cycle result](https://github.com/eliottcassidy2000/each-problem/commit/26f866fa21ff4d757adbd93057cf811b09ff6ba4) proves that c3,...,c7 are fixed by q, and its eigen formula fixes W8.

The coefficient at z^8 of −log det(I−zA) is c8 + N35 + N44 + c4/2, where N35 counts intersecting pairs of a triangle and five-cycle, N44 unordered intersecting distinct four-cycle pairs. This follows by expanding the disjoint-cycle determinant: disjoint pairs cancel, identical four-cycles contribute c4/2, and three cycles have total length≥9.

Inclusion-exclusion on shared vertices gives
N35 = (5r−10λ)c5 + b L_cyc.
For N44, count shared singletons, subtract shared pairs, add shared triples. No distinct quadrangles have the same four-site support. Put t=binom(q,3)−b. Then
N44=q binom(r4,2)−binom(q,2)binom(L4,2)+b binom(3μ,2)+t binom(λ,2).
Therefore
**c8=W8/8−N35−N44−c4/2**
is fixed by q for EVERY DRT, not just Paley. This closes the degree-eight question; no claim at length9.

Literal no-repeat DFS and all marked triple tests for Paley examples:
|q|cyclic triple L|transitive triple L|N35|N44|c8|
|---:|---:|---:|---:|---:|---:|
|7|12|12|588|210|0|
|11|42|33|29040|12210|7425|
|19|156|105|2079360|950760|2349540|

Three archive lenses: [S24e five-cycle triple correction](https://github.com/eliottcassidy2000/math/commit/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). Peer [named cycle overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): higher connected overlaps enter at nine, precisely after this two-cycle correction closes. The theorem is not an RH, Hamilton extremum, or Chan–Pak claim.
