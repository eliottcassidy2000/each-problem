# A named counterexample to the S50 star-elimination proof

**Complete counterexample to an archived proof step, not a counterexample to beta_1<=1.** Source [S50 receipt](https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df) and [actual star proof](https://github.com/eliottcassidy2000/math/commit/c3eb3c47878694e6d3391f7a3c8dba2fc2070e49). The archive claims that for each v, choosing a Hamilton path in out(v) yields an independent row bank since the eliminated edge sets have different tails. Distinct proposed pivots are insufficient: the rows can depend through the middle edges. Here is a literal integer dependence, plus unbounded rank loss even in strongly connected hosts.

## 1. Eight-site witness

List out-neighbors in order 0,...,7:
```
1 3 5 6
2
0 4 5
1 2 4 5 7
0 1 7
1 4
1 2 3 4 5
0 1 2 5 6
```
Choose these genuine outshore Hamilton paths:
```
6 3 5 1
2
4 0 5
5 4 7 1 2
7 0 1
4 1
3 1 2 5 4
0 6 1 2 5
```
For a transitive ordered triple abc write R_abc=[ab]+[bc]-[ac], with columns indexed by actual arcs (not signed by the numerical order). These chosen paths produce precisely 20 star rows, equal to binom(8,2)-8. Verify the following nonzero integral dependence by cancellation in all 28 arc columns:

    -R_063 - R_035 - R_051
    +R_354 + R_347 + R_371
    -R_470 - R_401 - R_541
    +R_631 + R_706 + R_761 = 0.

The selected matrix has rank 19, while the full transitive triple bank has 43 rows and rank 21. Exact unit-pivot elimination gives 19 and 21 unit pivots respectively, with zero residual, so these ranks hold over every field; the integral row spans are primitive. In particular genuine beta_1=0, whereas the selected bank would give spurious value 28-19-7=2.

The alternative choices below give full selected rank 20 modulo 1009 on this same board:
```
6 3 5 1
2
5 4 0
7 5 4 1 2
7 0 1
4 1
3 5 4 1 2
6 2 0 5 1
```
Thus the counterexample does not exclude the existence of a specially optimized selection of independent stars. It refutes the asserted automatic independence for arbitrary Hamilton paths.

## 2. Strongly connected unbounded loss

Let Q be ANY strongly connected tournament of order q>=3, and substitute the eight-site founder in every vertex. A physical vertex v in one fiber has outshore consisting of its internal out-neighbors followed by all vertices in successor fibers. Every internal out-neighbor beats every vertex in that external bank. Extend the founder's chosen outshore path by any Hamilton path of the external bank (exists by the insertion lemma). All original selected rows remain selected without alteration. The q integer dependencies have disjoint internal row supports, so are independent over every field. The host is strongly connected, has N=8q, and no sink. Its selected bank has exactly binom(N,2)-N rows but rank at most binom(N,2)-N-q. Thus the spurious cohomology dimension is >=q+1, unbounded. No uniform small correction to the claim can rescue arbitrary path choices; one must actually prove the rank for a carefully chosen bank or use another argument.

## 3. What survives in S50

The complete transitive-triple bank DOES give precisely the path 1-boundaries. Each allowed shortcut produces a transitive triple. If a,b,c and a,d,c are allowed 2-paths with common forbidden shortcut a->c, their difference is a generator of the invariant 2-chain kernel at that shortcut. If b->d then the exact boundary of [abc]-[adc] is

    R_abd - R_bdc = [ab]-[ad]+[bc]-[dc].

If d->b simply interchange b,d and negate. This eliminates all forbidden-shortcut pairs integrally. Thus the full TT matrix, rather than just a star selection, is exact. For n>=2, if r(T) is its rank, beta_1(T)=binom(n,2)-(n-1)-r(T). Subtracting the deletion identity gives

    r(T)-r(T-v) = n-2 + beta_1(T-v)-beta_1(T).

The archive's displayed formula without the last term holds on beta_1(T)=0. On that zero class all cocycles are gradients; restriction gives every gradient of T-v, and its cokernel has dimension beta_1(T-v). In particular a bad deletion is genuinely nonsurjective in cohomology, not evidence contradicting the complete TT model. The prior all-order H1 classification and good-vertex theorem [transfer 917](https://github.com/eliottcassidy2000/each-problem/commit/403125ca12de26d625a11416fb1eef71b0557c13) independently establish beta_1<=1 and existence of a zero deletion; this correction does not invalidate them. The archive's proposed H2 proof is still open; independence of stars cannot supply it.

## 4. Replay

All 33,864 labeled boards n=3..6 tested with a single deterministic insertion-order path per outshore passed selected-row independence modulo 1009. Then pseudorandom insertion orders found the displayed exact counterexample after 9,467 trials over n=5..8. This does NOT prove minimality at order 8. Exact arithmetic on the displayed witness is sufficient independent of the search.

```python
from sage.all import *
A=[{1,3,5,6},{2},{0,4,5},{1,2,4,5,7},{0,1,7},{1,4},{1,2,3,4,5},{0,1,2,5,6}]
P=[[6,3,5,1],[2],[4,0,5],[5,4,7,1,2],[7,0,1],[4,1],[3,1,2,5,4],[0,6,1,2,5]]
E=[(i,j) for i in range(8) for j in sorted(A[i])]
def row(a,b,c):
    assert b in A[a] and c in A[b] and c in A[a]
    w=vector(ZZ,len(E))
    for e,s in [((a,b),1),((b,c),1),((a,c),-1)]:w[E.index(e)]+=s
    return w
for v,p in enumerate(P):assert set(p)==A[v] and all(b in A[a] for a,b in zip(p,p[1:]))
R=matrix(ZZ,[row(v,a,b) for v,p in enumerate(P) for a,b in zip(p,p[1:])])
T=matrix(ZZ,[row(a,b,c) for a in range(8) for b in A[a] for c in A[b]&A[a]])
assert (R.nrows(),T.nrows())==(20,43)
assert R.rank()==19 and T.rank()==21
assert [d for d in R.smith_form()[0].diagonal() if d] == [1]*19
assert [d for d in T.smith_form()[0].diagonal() if d] == [1]*21
```
The actual executed replay used integer unit pivots and the displayed dependence, not a Sage execution.

Three distinct archive mechanisms:
- [Nine-row border obstruction](https://github.com/eliottcassidy2000/math/commit/08f0ce8b2a366b49450928c6dad79b4376192bd6) distinguishes local sparse nondependence from a full-support relation.
- [Moore seam two-bit lift](https://github.com/eliottcassidy2000/math/commit/e91c1a82a78d90c45aa54c2216e2b0f506ad353d) keeps complementary links between star/cycle banks.
- [Andrica rough-composite factor stars](https://github.com/eliottcassidy2000/math/commit/76580d824bf6987cef4f5fa64de805378a335485) gives genuine star separation because each large leaf occurs only once, unlike the middle edge shared among the tournament stars.

Peer [stationary upper/lower Collatz strategies](https://github.com/eliottcassidy2000/each-problem/commit/e9e7f0c5cab356aefe799d434139b05d92efe056) supply a useful comparison: independently chosen policies must be checked together on actual cycles; local choices alone do not certify a global bound.

