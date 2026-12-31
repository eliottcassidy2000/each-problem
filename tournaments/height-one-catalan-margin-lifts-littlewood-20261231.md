# S592 — height-one Catalan margin lifts: exact Fibonacci/Pell transfer

Historical [Opus S592](https://github.com/eliottcassidy2000/math/commit/673f7631d81c148413f2bd96bdaa79fe5a7d5d11) concerns round dichromatic rigidity and cyclotomic clocks. The archive's all-order regular dichromatic question was already closed in [balanced Catalan near-regular shore margins](https://github.com/eliottcassidy2000/each-problem/commit/b20571cfa664dd39e51eb8ea9eefd3e67298459c), which counted feasible *marked profiles* (Catalan) but not their lift multiplicities. Here we count the lifts exactly at height at most one. The old finite sporadic census does not prove a global tight-set classification.

## Statement and cut identity

Two ordered transitive shores of size m in a nearly regular 2m-tournament give cross-matrix row sums i−1+a_i and column sums m−j+b_j, with a_i,b_j binary, equal total bit sums, and prefix height
h_k = sum_{i<=k}(a_i−b_i) >=0, h_0=h_m=0.
We consider profiles with h_k<=1. Relative to the strict lower triangular base matrix, an error U is an upper entry 1 at (i,j), i<j; D is a lower entry 0 at (j,i). Each spans the cuts i,...,j−1. Across a cut k the total number of these errors equals h_k exactly: subtract the column-prefix sum from the row-prefix sum, then subtract the strict lower-triangle baseline. Internal entries cancel. U adds one, D also adds one because it subtracts an incoming lower entry. Thus no error crosses a zero-height cut; the nonzero excursions are independent.

## Two-state exact transfer

Inside an excursion rising at s and falling at e, the nonzero cuts [s,e−1] must be tiled by disjoint intervals of errors, each labeled U or D. A start has (a_s,b_s)=(1,0), an end (0,1); either U or D can start/end, with forced diagonal 0 for U, 1 for D. At an intermediate site i (s<i<e), c_i=a_i=b_i. Either there is no joint (the same error continues), or the previous interval ends and another starts. At a UU joint the off-diagonal contribution is +1 in both row and column, allowed iff c_i=1; at DD it is −1 in both, allowed iff c_i=0. At a switch the contributions cancel in the relevant coordinate, so either bit is allowed. Diagonal is forced in each case. These possibilities give
```
M_0 = [[1,1],[1,2]],   M_1 = [[2,1],[1,1]]
N(c) = [1,1] M_{c_{s+1}} ... M_{c_{e−1}} [1,1]^T.
```
Same-type transfer has weight 1 (no joint) plus one if a split of that type is legal. Off-diagonal means a switch, hence one. Given a path and a choice of continuation versus same-type split, the corresponding matrix is literal and unique. The lift count of the complete marked profile is the product of its excursion counts; zero-height spectator sites have just their diagonal.

## Exact extremal weights

For k interior bits, N(c) is maximal exactly at constant words, minimal exactly at alternating words (for k=0,1 these restrictions are vacuous). To see it, sort the current positive coordinates as x>=y. Either operation gives sorted output with smaller coordinate x+y and larger coordinate 2x+y or x+2y. Both sorted operations are coordinatewise increasing. Hence at every stage the larger choice maximizes all future maxima and the smaller choice minimizes all future minima; strictness follows when x>y, which holds after the first step. The maximal operation retains the larger label (constant bits), while the minimal changes it (alternating bits).
Thus the maximum is F_(2k+3), with first values 2,5,13,34,89,... by the trace-three determinant-one matrix recurrence. The minimum P_k has P_0=2,P_1=5 and P_k=2P_(k-1)+P_(k-2), first values 2,5,12,29,70,... by the sorted smaller-coordinate update.

## Sum over all marked height-one profiles

A length-one spectator has two bit choices and weight one each. An excursion of length k+2 (k interior positions) has 2^k bit words, and sum of its lift counts is
[1,1](M_0+M_1)^k[1,1]^T=2*5^k.
The full matrix count W_m on h<=1 therefore has ordinary generating function
```
sum W_m z^m = 1/(1−2z−2z²/(1−5z)) = (1−5z)/(1−7z+8z²).
```
Hence W_0=1,W_1=2 and W_m=7W_(m−1)−8W_(m−2), giving 1,2,6,26,134,730,4038,... . The number of unweighted feasible profiles in this class is instead (3^m+1)/2: replace excursion weight 2*5^k by 2^k in the same decomposition. Neither count applies to height>=2.

## Exact replay and connections

Enumerate rows with popcount i−1 or i, pruning by each column's attainable final range m−j or m−j+1, through m=6. The full valid matrix counts (all heights) are 2,6,26,158,1312,14584. The height<=1 profile counts are 2,5,14,41,122,365; the corresponding matrix counts match the recurrence above. Every one of those 549 profiles is verified against its individual excursion product, and all lifts are integers. Independent audit confirmed the cut identity, exact local weights, sorted strict extremum, and Fibonacci/Pell recurrences.

Three archive lenses: [the exact Catalan margin language](https://github.com/eliottcassidy2000/each-problem/commit/b20571cfa664dd39e51eb8ea9eefd3e67298459c) counts profiles but not matrices; [carousel root repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) also prices named crossing errors at prefix cuts; [clean-cut first excess](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b) isolates spectator padding from inter-window interactions. The [dyadic radial endpoint chart](https://github.com/eliottcassidy2000/each-problem/commit/5370b2943011daa021e85b933cbdd76a75b162fd) also shows why a lower protector count alone is weaker than a physical cut. Here capacity one forces an exact two-state transport; capacity two requires joint endpoints of coexisting errors. This is a marked tournament matrix theorem, not a proof of Lonely Runner or any unrestricted entropy bound.
