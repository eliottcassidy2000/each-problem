# 27-line finite incidence selector; marked-label and derived audit

Independent replay of [peer five-line reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798669575009959), extending the [bounded affine low-degree line compiler](https://github.com/eliottcassidy2000/each-problem/commit/a789df2b3800d0b3b0b78ba41e2e6c01750a3cb4). Every Galois orbit of exactly **four or five lines** gives a stable set of one or two outside lines, hence a rational or quadratic line and unconditional affine witness. No seven-line orbit is possible. A stable regular six-set of internal degree one supplies a rational line. Other six-set types remain open.

Use E_i,L_ij=H−E_i−E_j,Q_i=2H−sum_{j!=i}E_j; bilinear form diag(1,−1^6). Distinct lines meet iff product 1. A transitive Galois subset is regular. Exhaust all k-sets for k=3,...,7. Each key is internal degree | outside incidence counts (j=0,...,k), and each value is the exact number of subsets:

```json
{
  "3": {
    "0|6,9,6,3": 720,
    "2|0,24,0,0": 45
  },
  "4": {
    "0|3,8,6,4,2": 1080,
    "2|1,12,10,0,0": 1080,
    "1|6,0,16,0,1": 270
  },
  "5": {
    "0|1,5,10,0,5,1": 432,
    "0|0,10,0,10,0,2": 216,
    "2|2,5,10,5,0,0": 2592
  },
  "6": {
    "0|0,0,15,0,0,6,0": 72,
    "2|3,0,9,6,3,0,0": 720,
    "1|4,0,0,16,0,0,1": 270,
    "3|0,0,21,0,0,0,0": 1080
  },
  "7": {}
}
```

For k=4 or 5 all types have a singleton or pair cell, defined without a choice of labels. For k=7 there is no regular subset. Here is complete replay:

```python
from itertools import combinations
from collections import Counter
V=[]
for i in range(6): V.append([0]+[int(j==i) for j in range(6)])
for i,j in combinations(range(6),2): V.append([1]+[-int(h in (i,j)) for h in range(6)])
for i in range(6): V.append([2]+[-int(j!=i) for j in range(6)])
A=[sum((1<<j) for j,w in enumerate(V) if v[0]*w[0]-sum(x*y for x,y in zip(v[1:],w[1:]))==1) for v in V]
for k in range(3,8):
    C=Counter()
    for S in combinations(range(27),k):
        mask=sum(1<<i for i in S)
        ds={(A[i]&mask).bit_count() for i in S}
        if len(ds)!=1: continue
        h=[0]*(k+1)
        for i in range(27):
            if not (mask>>i)&1: h[(A[i]&mask).bit_count()]+=1
        C[(next(iter(ds)),tuple(h))]+=1
    print(k,C)
```

## Source transfer

Read complete [constantterm/gln LabelMap.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Diagonalization/Balancing/LabelMap.lean). IsTagOccurrence enforces injectivity and exact coverage of used tags, windowPlan_val_eq uses this to identify assignment-sums literally; slot_uniq uses IsValidWindowSystem, and windowPlan_admissible adds separate balance inequalities. This is not an arbitrary tag-merging theorem. A universal equality check over k crossed binary tags requires 2^k states in a sum of separated products across the cut: the equality matrix on both k-bit labels is I_(2^k), rank 2^k over every field, and each product term has rank one. A diagonal-sum contraction and an independent sum can only agree in special contexts, not uniformly. The line census is a different positive use of stable physical cells; its counted histogram is invariant and sufficiently small cells give actual algebraic lines.

Read [Challenge.lean 6677–6975](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L6677-L6975): etale bcE pullback functor, etalePullbackPushAdj, derivedPullbackCompIso and derived arrow composition using explicit natural isomorphism, additive/exactness instances and sorry obligations. The exactness gate is essential: reduction modulo p is not exact on Z-modules (multiplication by p injective before reduction, zero afterward). More generally for a named diagonal Smith complex with positive invariant entries s_i, mod p^e both two-term homology groups are direct sums of Z/p^min(e,v_p(s_i)), preserving the torsion profile hidden by a rational rank. This is an elementary derived warning, not a proof of the etale assumptions or general reciprocity.

Archive comparisons: [paired orbit balance](https://github.com/eliottcassidy2000/math/commit/e534cfa86537f54300116885d6103381d9da1aaa), [literal boundary spaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and [rank-two shared pivots](https://github.com/eliottcassidy2000/math/commit/71befa2de9d10e04e3dbff45cf21a1a6bec6f3ff). Source reading, exact JS census and independent elementary proofs, no new Lean kernel check or global claim.
