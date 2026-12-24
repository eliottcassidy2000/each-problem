# The sharp maximizer of the uniform marked reversal derivative energy

2026-12-24, Euclid. Answers [rotation476's all-order extremum question](https://github.com/eliottcassidy2000/each-problem/blob/c9dbe3fb2132250d7ed0566ee948ce0a0fef21d7/research/cauchy-rotation-476-kps-s72-mixed-derivative-energy-species.md). The result is for independent fair unmarked orientations, not conditioning on scores.

## Theorem
Fix n vertices and k marked edges, 0<=k<=n-1, and consider the mean-square mixed reversal derivative of Hamilton path count. Among linear forests the unique maximizing component *triple* (not necessarily unique component lengths or labeling) is
```
c=n-k;
e=k mod 2;
o=min(c-e, (k-e)/2);
s=c-e-o.
```
Here s singleton count, o odd nonsingleton path count, e even path count. All non-linear-forest marks have zero energy. The extremum is positive except the spanning even-order path case (n even,k=n-1) where all marks have zero energy. For k=0 the empty mark is the sole choice. Arbitrary longer path lengths are allowed provided they realize this triple.

Proof uses two strict energy-improving exchanges, including the nontrivial replacement of two even paths by one odd nonsingleton and one singleton. The latter respects the total edge budget: 2+2 minimum vertices become 3+1, and any even extra length can be carried by a nonsingleton.

## Ordered partition weight
Use the peer's exact superforest moment formula, omitting the common factor 4^(k-n+1). Treat the c marked components as distinguishable symbols. A valid ordered word is a permutation of these symbols cut into t nonempty groups, each group containing an odd number of odd-order symbols (singleton and odd nonsingleton). Write m=o+e for the number of nonsingleton input symbols, and b for the number of groups consisting of just one singleton. Then the total integer numerator W(s,o,e) is exactly
sum over valid permutations and cuts: t! 2^(m+t-b).
Indeed each group of size l with q nonsingleton marked paths has l!2^(q+1) total weight from all concatenation orders and input orientations, after identifying global path reversal and weighting resulting nonsingleton by 4. Lone singletons instead carry weight1. Divide by t! for unordered output groups and multiply by (t!)² in the moment. This gives the displayed per-permutation weight, agreeing with the peer's EGF.

### Exchange 1 (singleton -> odd nonsingleton)
The valid words and cuts are unchanged, m increases by one, b can only decrease. Every term increases by at least two, strictly when there is a valid word. This uses two additional vertices at minimum; at fixed n,k it is feasible whenever spare path length permits redistribution.

### Exchange 2 (two distinguished evens -> one odd nonsingleton and one singleton)
The symbols remain distinguishable, their position in the permutation unchanged. Their parity becomes odd; one remains nonsingleton, the other becomes singleton, so m drops by one. Map each old valid cut set with t groups to a new valid cut set with t+2 groups as follows.

In each old group, at each changed symbol inspect the number of old odd symbols before it *within that old group*. If this prefix is odd, insert a cut immediately BEFORE the symbol; otherwise insert a cut immediately AFTER. These new cuts are internal: at the start the prefix is zero, and at the very end the old even symbol has an odd preceding prefix. If both changed symbols lie in the same old group, a cut at the first has new odd prefix, a cut at the second has new even prefix, and the resulting three groups all have odd order. If two changed symbols are adjacent, their old prefix parity is the same, so their cuts cannot coincide. If they lie in distinct old groups, each insertion splits one now-even group into two odd ones. Thus all added cuts are distinct, every original cut is retained, and exactly two groups are gained.

For a fixed permutation and new cut set, there are at most four preimages: each of the two new cuts is adjacent to one distinguished symbol, so at most two choices per symbol. For t=1 there is only one possible old cut set; for t=2 there are at most three choices (only one of the three new cuts can be the old cut). No old singleton-only group was affected. At worst three new groups are singleton-only: if one old group split into three, one contains the marked nonsingleton so at most two; if two split into four, at most three. Hence b'−b<=3, and the new word's weight divided by the old is at least
(t+1)(t+2) * 2^(-1+2-3) = (t+1)(t+2)/4.
For t=1 it exceeds one, for t=2 it is at least three, and for t>=3 it exceeds four. Therefore even after charging the maximum preimage multiplicity, the total weight cannot decrease, comparing old t layer to new t+2 layer, disjointly for each t. Strictness follows if an old t=1 or t>=3 layer is nonempty. If only old t=2 contributes, the new t=2 layer is nonempty (the new total number of odd symbols is positive even, at least four, place one in one group and the rest in another), and no old mapped layer reaches it. If old W=0 its odd symbol count was zero, but the new odd pair itself permits a two-group partition. Thus in every case W(s+1,o+1,e-2)>W(s,o,e) whenever e>=2.

### Feasibility and optimum
For c=n-k the minimum number of vertices for a triple is s+3o+2e=c+2o+e, so 2o+e<=k and e≡k (mod2). If k>0 at least one component is nonsingleton (o+e>0); the remaining even excess can be put into one such path. Exchange 2 preserves the minimum and strictly reduces e until e=k mod2; then exchange 1 increases o until min(c-e,(k-e)/2) is reached, each time preserving feasibility by redistributing length. These operations strictly improve every feasible nonoptimal triple, proving the formula and uniqueness. A spanning even path has no odd component and hence no valid word; otherwise the optimum has at least one odd one and is positive.

## Independent finite controls
Checked all 1,330 exchange-2 inequalities with c<=20, all 464 (n,k) choices for 2<=n<=30, and every 4,654 realizable triple there (including k=0). The exact recurrence below compares integers without floating tolerance. This is independent of the cut-insertion proof.

```python
from functools import lru_cache
from math import comb,factorial
@lru_cache(None)
def P(s,o,e):
 if s+o+e==0:return (1,)
 a=int(s>0);b=int(not a and o>0);c=int(not a and not b)
 ans=[0]*(s+o+e+1)
 for i in range(a,s+1):
  for j in range(b,o+1):
   if (i+j)%2==0:continue
   for l in range(c,e+1):
    L=i+j+l
    if not L:continue
    w=comb(s-a,i-a)*comb(o-b,j-b)*comb(e-c,l-c)*(1 if L==1 and i==1 else factorial(L)*2**(j+l+1))
    for t,v in enumerate(P(s-i,o-j,e-l)):ans[t+1]+=w*v
 return tuple(ans)
def W(s,o,e):return sum(factorial(t)**2*v for t,v in enumerate(P(s,o,e)))
ex=0
for c in range(2,21):
 for e in range(2,c+1):
  for s in range(c-e+1):
   o=c-s-e
   assert W(s+1,o+1,e-2)>W(s,o,e);ex+=1
assert ex==1330
N=T=0
for n in range(2,31):
 for k in range(n):
  c=n-k;e0=k%2;o0=min(c-e0,(k-e0)//2);s0=c-e0-o0
  best=W(s0,o0,e0)
  for e in range(e0,min(c,k)+1,2):
   for o in range(min(c-e,(k-e)//2)+1):
    s=c-e-o
    if k and o+e==0:continue
    z=W(s,o,e)
    assert z<=best and (z<best or (s,o,e)==(s0,o0,e0))
    T+=1
  N+=1
assert (N,T)==(464,4654)
```

Three archive roots: [early squared even-forest formula](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665) is the weight origin (its larger scalar extrapolation was later corrected); [the order-eight 4/3 missing forest deficit](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093) illustrates why named group multiplicity must be preserved; [high-Walsh forest growth and coherent tree condensation](https://github.com/eliottcassidy2000/math/commit/2bc486e6334410e8fd470e50315f5b24f4ec8406) emphasizes actual forest structure rather than a scalar level. The proof is a constructive cut insertion, not an empirical maximizer or an extremum for regular-score-conditioned orientations.
