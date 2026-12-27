# Exact perfectness threshold and an all-order adjacency obstruction surviving full partial-cover and spectral data

Transfer 1113 / 5413, chronological index 849/raw 850, Kind-Pasteur March 22 S20cd [source](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The source asks whether metagraph adjacency can be recovered from scalar invariants, conjectures order-five perfection and suggests retaining the whole cycle profile. We prove the exact perfection cutoff and show that even a far richer invariant register does not determine adjacency, with a strong infinite family.

## 1. Both ordinary and converse-folded metagraphs are perfect exactly through order five
At n=3..5 compute exact clique and coloring numbers of *every induced subgraph*. For a subset S with least vertex v, use
```
omega(S)=max(omega(S-v),1+omega((S-v) intersect N(v))).
chi(S)=min_{I independent subset S,v in I} [1+chi(S-I)].
```
The recurrences are exhaustive, not greedy coloring. Enumerating actual class-quotient edges gives:
| n | graph | induced subsets | clique | chromatic |
|---:|---|---:|---:|---:|
| 3 | ordinary | 4 | 2 | 2 |
| 3 | folded | 4 | 2 | 2 |
| 4 | ordinary | 16 | 3 | 3 |
| 4 | folded | 8 | 3 | 3 |
| 5 | ordinary | 4096 | 4 | 4 |
| 5 | folded | 1024 | 4 | 4 |
All 5,152 comparisons agree, so these small graphs are perfect (n<=2 trivial). In particular the source's order-five conjecture is true, but its reason omega=chi alone was not sufficient.

At n=6 the following five masks in order form an induced chordless C5 in the ordinary graph: (0,2,10,26,16). In the converse-folded graph use (0,2,10,20,16), with each mask understood as the representative of its converse orbit. At n=7 the ordinary and folded C5 both use (0,2,10,26,16). Masks use lexicographic i<j, bit1 means i->j. They are asserted as quotient edges, not as five physical cube flips among those precise labels. The five vertex classes and the five cycle edges are distinct, with all other pairs nonadjacent. Hence omega=2 and chi=3 on each induced subgraph. The [convex padding theorem](https://github.com/eliottcassidy2000/each-problem/commit/3f7d8baded8967160e6d108aa81c16d66f8d5fe0) embeds the ordinary and folded graphs as induced subgraphs by adjoining a global source and sink. Use the six-site seed for even orders and seven-site seed for odd orders, proving that BOTH families are imperfect at every n>=6. No growing-order spectral assumption enters this exact threshold.

## 2. Full adjacency obstruction, including strong nonconverse classes
Let T=mask556, U=mask697 at order7. Both are strong, rigid and not isomorphic to each other or to each other's converse. They agree in:
* H=89, sorted score multiset (2,2,2,3,3,4,5), Aut order1;
* the entire directed simple-cycle vector for lengths 3..7: (10,16,20,16,6);
* traces of adjacency powers 1..7: (0,0,30,64,100,372,1141);
* traces of sign-skew adjacency powers 1..7: (0,-42,0,486,0,-6474,0). Thus both characteristic polynomials match by Newton identities;
* the ENTIRE partial path-cover inventory P_{u,r}=sum_{|X|=u} P_r(T[X]) for all sizes u and cover counts r. In particular the full cover profile agrees, P_1..7=(89,531,857,550,160,21,1).

The partial cover table (entries r=0..7, including P_{0,0}=1):
```
0: 1,0,0,0,0,0,0,0
1: 0,7,0,0,0,0,0,0
2: 0,21,21,0,0,0,0,0
3: 0,55,105,35,0,0,0,0
4: 0,115,325,210,35,0,0,0
5: 0,181,675,645,210,21,0,0
6: 0,183,873,1110,535,105,7,0
7: 0,89,531,857,550,160,21,1
```
But the sorted one-vertex deletion H decks differ: T has (9,15,23,25,37,37,37), U has (9,23,23,25,27,33,43).

The third strong board D=mask557 differs from T by one physical flip (bit0). T is thus adjacent to D. U is NOT adjacent to D or its converse (folded distance is exactly two), while T is folded distance one. D has H=73. The equal invariant register for T/U therefore cannot determine adjacency even when compared to an explicitly fixed common target D, even after converse folding. Equal partial cover counts are much stronger than equality of ordered path number H alone, and both ordinary spectra and the cycle profile are included.

For context, the literal orbit census through seven sites:
| n | collisions between nonconverse classes with H,score,Aut,c3 | with full cycle vector | also adjacency spectrum | also skew spectrum |
|---:|---:|---:|---:|---:|
| 4 | 0 | 0 | 0 | 0 |
| 5 | 1 | 0 | 0 | 0 |
| 6 | 7 | 0 | 0 | 0 |
| 7 | 87 | 22 | 22 | 22 |
The first weak-invariant failure is the five-site pair 8/10 against the transitive target. For the full cycle vector + H, score, Aut + both spectra, the first nonconverse collision occurs at seven; among strong classes at seven there are ten such collision bins. The specific strong witness above also ties the partial covers. This statement of first nonconverse collision is for the listed finite census, not for the more restrictive marked-deletion invariant.

## 3. Infinite propagation, preserving these actual invariants and the adjacency distinction

### Ordinal padding
Adding a single global source preserves H, the full cycle vector (append zero at new length), and makes the same degree-list extension on both boards. It preserves the partial path-cover inventory by uniform composition: for a fixed inner subset, a new singleton source can start one of the existing paths or make a separate singleton path; summing over subsets of each size depends only on the preceding partial cover table. Aut remains unchanged. Both spectra remain equal: write S=A-A^T for sign-skew adjacency, P(z)=det(zI-S), Q(z)=det(zI-S-11^T)=2^n char_A((z-1)/2). The matrix determinant lemma gives 1^T(zI-S)^(-1)1=1-Q/P, and a global source adds the skew bordering
```
P_new(z)=zP(z)+P(z)-Q(z).
```
Its ordinary adjacency characteristic polynomial is simply multiplied by z. Thus equality of both characteristic polynomials is maintained, even though skew spectral equality alone would not necessarily suffice. The global sink gives the same argument.

A single-source padding is isometric in the ordinary graph by the strict alignment swap of transfer1112, so it preserves the adjacency distinction. Source-sink padding does the same in the folded graph. To extend the folded witness to even n, first add just a global source to T,U,D at n=7. For strong interiors, a source-padded board cannot be adjacent to the converse of another source-padded board: the latter has a global sink and no source. Reversing an interior arc leaves the source; reversing an arc from the source destroys its source status but cannot create any sink (the source loses only one win and the other vertex gains a win). Thus no newly folded adjacency appears. Subsequent source-sink padding gives all even orders >=8, and from the original seed all odd orders >=7. Hence at every order >=7 these invariants fail to determine either ordinary or folded adjacency.

### Strong odd-order propagation by a flagged wrapper
There is also a strong infinite family. Adjoin x,y with x->core->y and y->x. If the core is strong, its vertices' new scores lie in [2,m-1], where m is its size, and x,y have unique extreme scores m and1. The resulting board is strong. A flip involving x or y cannot produce another flagged wrapper of strong core: reversing y->x makes it nonstrong; reversing x->v leaves y as the only score1 site whose outneighbor x now has score m-1 rather than m; reversing v->y is the converse argument. An internal flip leading to another such wrapper must preserve x,y (their scores still extreme), so recovers an internal adjacency. Converse swaps the two boundary roles. Therefore this wrapper is an induced embedding of the strong-core adjacency subgraph into strong boards two sites larger, also after converse folding.

All the equal invariants survive. For partial cover inventories, fix the used subset of the two new ports; maximal runs in the inner subset are linked to those singleton ports in a finite host. The ordered run yield is r!P_r(inner subset), so the host formula depends only on the partial cover inventory after summing over equal-sized inner subsets. For simple cycles, every new cycle uses y->x and a single nonempty directed path within the core; the added length-(u+2) count is sum_{|X|=u} H(T[X]) (u>=1). These are equal by the partial-cover hypothesis. Equality of H follows from the full cover table, Aut from unique extrema, and sorted scores from the common offset. Finally the wrapper's two-site borders in either adjacency matrix have rank-one all-ones connections to the core. Their determinant is determined by the core characteristic polynomial and scalar resolvent 1^T(zI-A)^(-1)1 or its skew counterpart. The skew counterpart is 1-Q/P as above, and the ordinary counterpart follows from the rank-one Sherman–Morrison formula at 2z+1. Thus both spectra are preserved by equality of P,Q. Iterating proves strong obstructions at every odd order>=7, not just possibly disconnected ordinal pads. Independent checks of full partial cover tables, cycle vectors and both traces at successive wrappers:
| n | H(T)=H(U) | H(D) | common simple-cycle vector |
|---:|---:|---:|---|
| 7 | 89 | 73 | 10, 16, 20, 16, 6 |
| 9 | 1329 | 1101 | 17, 37, 75, 131, 187, 183, 89 |
| 11 | 23301 | 19761 | 26, 73, 193, 461, 973, 1723, 2437, 2473, 1329 |

### Replay and scope
Partition all labeled masks through n=7 by vertex permutation. For each representative, count H and partial cover table by subset Hamilton DP and the path-cover partition recurrence fixing the least vertex of each subset. Count simple cycles by anchoring the least label in each cycle and extending directed paths without repeats. Matrix powers compute all traces, with exact integers (including skew signs). Group by the displayed invariant keys; compare both raw and folded neighbor sets. For perfection, compute independent-set flags, clique and coloring recurrence above for every induced mask through n5; induced C5 search through n7 checks all nonconsecutive pairs. For the strong seed and wrappers through n11, verify the literal partial-cover table and both complete trace vectors by exact arithmetic. The infinite conclusions follow from the embeddings, not from finite census extrapolation.

Three archive lenses:
- [Even-graph metagraph and perfection](https://github.com/eliottcassidy2000/math/commit/94853aa4ae2fea371470173e5c5f96f029922639) motivates testing every induced subgraph rather than a single chromatic number.
- [Spectral twin separator](https://github.com/eliottcassidy2000/math/commit/30003192fbd196f5b86c93007adcbae8c42c3df5) shows why adding an adjacency spectrum can refine earlier collisions; our pair retains both spectra and still separates.
- [Partial Hamilton path support](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788b425b3a48dbb4307) motivates the full partial cover inventory instead of a scalar H.
Cross-repo searches for metagraph odd hole perfect, adjacency spectral invariant and tournament partial path cover returned no indexed matches in each-problem, abstract-structures, numerology and translations. The peer's [exact proper-host Hamilton context quotient](https://github.com/eliottcassidy2000/math/blob/c6d763f5705554162dd80f71f6409a0645a74973/research/hamilton-context-exact-factorial-register.md) gives a related marked observer distinction: the full cover table read here doesn't recover actual single-flip adjacency either. No claim of polynomial-time isomorphism or unrestricted Hamilton extremality follows.
