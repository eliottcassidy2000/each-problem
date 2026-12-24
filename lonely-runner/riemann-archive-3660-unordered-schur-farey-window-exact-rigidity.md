# S246: all-height finite classification of unordered Schur-rich 13-sets

Chronological archive index3660; [Opus July 11 S246](https://github.com/eliottcassidy2000/math/commit/477657f5903e53cd67924906f1f47556e5a26c66). The archive suggests E3 (unordered distinct positive Schur sums) as a rigidity witness and reports DC E3<=30 based on finite sampling. We correct that bound to a sharp **33**, and prove the exact finite classification for E3>=31 at **unbounded speed heights**. We previously classified the high *ordered* score at least72 in [S234/S235 continuation](https://github.com/eliottcassidy2000/each-problem/commit/dc2a2b8226250062210816767321ab50d5a980bb); that is a different statistic because doubled terms contribute to the ordered score. The new unordered classification does not assume it.

## Exact theorem
For primitive strictly increasing positive thirteen speeds, define E3=# unordered pairs i<j with x_i+x_j in V. E3<=36. All sets with E3>=31 have max<=24; there are exactly 236:
```
E3     31  32  33  34  35  36
count  145 53  24   9   4   1
```
Exactly eight are divisor-complete (DC), with counts 4,2,2 at scores31,32,33. The sharp DC maximum33 occurs just at [1,...,14] minus6 and minus7. In particular this is a counterexample to the source's claimed <=30, not to loneliness. In this entire high-Schur class, M<2/27 iff the primitive set is AP {1,...,13} or GW {1,...,11,13,24}. Both M=1/14. The source's formulation incorrectly omits the GW equality (it even cites it in the preceding S244). All other high-Schur sets have M>=2/27, sharp at {1,2,3,4,5,6,7,8,9,11,12,13,20}. DC high-Schur minimum M=2/23, attained by three sets. Minimum by score:
```
score  all sets   DC sets
31     1/14       2/23
32     2/27       2/21
33     1/13       2/23
34     1/13       none
35     1/13       none
36     1/14       none
```
31 is sharp as a finiteness threshold: {1,...,12,w} with w>24 contains exactly 30 unordered Schur triples and arbitrarily large w. Thus the all-height result cannot be extended to score30 with the same finite conclusion. At deficit6 the same symbolic recursion returns 580 rank-one states and 26 rank-two states; the latter are expressed in two free real coordinates, not all bounded primitive representatives. No exhaustive classification of M in those cones is asserted here.

## Proof by ordered nested matching cones
For a given target x_j and previous j-1 sites, every pair contributing to it uses distinct endpoints (strictly increasing speeds). If the occupied endpoints are i_1<...<i_(2r), the only viable matching pairs the first with last, second with penultimate, etc: sorted endpoints reverse under subtraction from x_j. Consequently r<=floor((j-1)/2), and the sum of these maxima is36. Write D=36-E3. For D<=5, enumerate each possible ordered subset of 2r earlier sites with per-row defect floor((j-1)/2)-r; spend at most five total. **No upper cutoff on numerical x_j is introduced**.

Represent all x_1,...,x_{j-1} as rows of an integer matrix A applied to a free real vector z. For r=0, introduce one free coordinate for x_j. For r>0, define x_j by one matched pair and add equality of the sum for every remaining matched pair. Eliminate linear equalities exactly: for equation e dot z=0, solve a nonzero coefficient e_k, update each row to (r_i e_k-r_k e_i)/e_k before dropping column k; multiply all rows by |e_k| to avoid division. Dividing whole matrix or individual columns by positive integer gcd preserves parameterized column space. Zero-dimensional states cannot satisfy positivity. Intersect with x_1>0 and x_{i+1}-x_i>0. This uses exact strict Fourier-Motzkin elimination: divide out gcd, combine each positive and negative coefficient inequality with positive multipliers cancelling it, retain zero-coefficient inequalities. A variable with only one sign can be chosen arbitrarily far in that direction. A zero inequality 0>0 kills the state; empty system is feasible. Thus there is no floating optimizer or guessed realizability condition.

State equality compares the resulting integer row matrices; retain smallest defect if same matrix recurs. It is not necessary to canonicalize all equal column spaces. Selecting fewer pairs than happen to hold only *understates* E3, so every retained state witnesses at least36-D actual triples, and every eligible actual set follows some branch using its exact pairs. The recursion is exhaustive by induction.

For D=5 the surviving state sizes at j=2,...,13 are 1,2,7,42,346,2306,3445,1284,940,415,375,236. All final states are one-dimensional; each has a positive primitive integer ray, recovered by dividing gcd. Direct recomputation of E3 and DC yields the displayed counts. Independent literal scan of all C(21,13)=203,490 subsets agrees exactly on the 230 high-Schur sets with max<=21; six primitive rays have larger max. A stricter D=3 replay already gives 38 sets and excludes DC E3>=34, so the sharp DC maximum does not require the wider recursion.

For M computation at fixed physical V: the function min_i||v_i t|| is continuous piecewise-linear, nonzero slopes at every open cell. A maximum is on an own cusp or a meeting of two active opposing slopes, hence occurs at p/(a+b), including a=b for own cusp. Check every such rational p up to (a+b)/2 by symmetry. All values and min comparisons use exact fractions. This provides the Farey-window statement only under E3>=31 and refutes the original AP-only version. In the remaining E3<=30, the unbounded problem is genuinely still open.

## Archive and seminar lenses
- [Missing-hyperplane port affine rigidity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/missing-hyperplane-port-affine-rigidity.md) recovers a missing direction from the remaining named foliations and linear offset equations. Here symmetric matched Schur rows force a one-dimensional positive cone despite five missing pair slots.
- [S147 double-owner Farey dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s147-farey-double-owner-dictionary.md): the actual dominant owner pair determines a rational witness; our min score is evaluated by literal pair-sum cusp denominators, not merely translation-invariant energy.
- [33 collar and dyadic interval](https://github.com/eliottcassidy2000/numerology/blob/main/33/README.md) records 33:28 A203069 collar ratio and 33/56 uncovered mass. Here 33 counts distinct Schur pairs of DC extremizers, not ratios or prime collars.
- [Peer Ramanujan S246 reset automaton](https://github.com/eliottcassidy2000/each-problem/commit/dcf46408754d908f101c60d4cf95ddd44c3cfa1f) distinguishes rank-one resets from scalar vanishing and counts an avoidance language. Our matching-row defect language similarly fixes full column rank rather than conflating an observed statistic with actual geometric rigidity. The proof here establishes rank-one on a bounded-defect class, not the peer's all-depth matrix conjecture.

## Replay
Save the first block as s246.py; run python s246.py 3, 5, or 6 for the separate exact defect bounds. Save second as s246m.py and run python s246m.py for the rational cusp evaluation and independent finite scan. Only standard library, no external solvers.

```python
from itertools import combinations
from math import gcd,lcm
from fractions import Fraction as F
from functools import lru_cache
from time import monotonic
# Integers for all row forms, common denominator (irrelevant to homogeneous relations).
def norm(a):
    g=gcd(*a)
    return tuple(x//g for x in a) if g else tuple(a)
def normmat(A):
    g=gcd(*(x for a in A for x in a))
    return tuple(tuple(x//g for x in a) for a in A)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
@lru_cache(None)
def feasible(A):
    d=len(A[0]);I={norm(A[0])}|{norm(sub(A[j],A[j-1])) for j in range(1,len(A))}
    while I:
        if (0,)*d in I:return False
        if all(all(x>=0 for x in a) for a in I):return True
        # choose coordinate minimizing pair products
        k=min(range(d),key=lambda j:sum(a[j]>0 for a in I)*sum(a[j]<0 for a in I))
        P=[a for a in I if a[k]>0];N=[a for a in I if a[k]<0]
        Z={a[:k]+a[k+1:] for a in I if a[k]==0}
        for p in P:
            for n in N:
                z=tuple(p[i]*(-n[k])+n[i]*p[k] for i in range(d) if i!=k)
                Z.add(norm(z))
        I=Z;d-=1
    return True
def eliminate(A,eq):
    if not any(eq):return A
    k=max(i for i,x in enumerate(eq) if x)
    e=eq[k]
    # multiply all rows by abs(e), replace coordinate k
    return normmat(tuple(tuple((r[i]*e-r[k]*eq[i])*(1 if e>0 else -1) for i in range(len(eq)) if i!=k) for r in A))
@lru_cache(None)
def patterns(n,r):
    return tuple(tuple(zip(s[:r],s[r:][::-1])) for s in combinations(range(n),2*r))
def extend(A,pairs):
    if not pairs:
        return tuple(a+(0,) for a in A)+((0,)*len(A[0])+(gcd(*(x for a in A for x in a)),),)
    i,j=pairs[0]
    B=A+(add(A[i],A[j]),)
    for i,j in pairs[1:]:
        eq=sub(add(B[i],B[j]),B[-1])
        B=eliminate(B,eq)
        if not len(B[0]):return None
    # canonical normalization beyond common gcd: RREF of column span using rows free in original order:
    # elimination of highest free index retains earliest independent x indices, but scale columns may differ.
    # normalize each column separately (positive) preserves same span and future relations.
    B=tuple(zip(*(norm(col) for col in zip(*B))))
    return B
def solve(D):
    states={((1,),):0}
    for n in range(1,13):
        nxt={};maxr=n//2;attempt=0
        for A,d in states.items():
            for r in range(max(0,maxr-(D-d)),maxr+1):
                cost=d+maxr-r
                for pat in patterns(n,r):
                    attempt+=1
                    B=extend(A,pat)
                    if B is None or (B in nxt and nxt[B]<=cost):continue
                    if feasible(B):nxt[B]=cost
        states=nxt
        print('size',n+1,'states',len(states),'attempts',attempt,'dims',dict(__import__('collections').Counter(len(A[0]) for A in states)),flush=True)
    return states
if __name__=='__main__':
    import sys
    d=int(sys.argv[1]);S=solve(d)
    from collections import Counter
    one=Counter();DC=[]
    for A,dd in S.items():
        if len(A[0])==1:
            V=tuple(a[0] for a in A);assert gcd(*V)==1 and min(V)>0 and list(V)==sorted(set(V))
            E=sum(a+b in V for a,b in combinations(V,2));one[E]+=1
            if all(any(v%d==0 for v in V) for d in range(2,15)):DC.append((E,V))
    print('rankone distribution',one,'DC',sorted(DC),'higher',[(A,d) for A,d in S.items() if len(A[0])>1][:5])
```

```python
from s246 import solve
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from collections import defaultdict
from math import gcd
S=solve(5);mins=defaultdict(lambda:F(1));hist=defaultdict(list);control=set()
for A in S:
    assert len(A[0])==1
    V=tuple(a[0] for a in A);assert gcd(*V)==1
    e=sum(a+b in V for a,b in combinations(V,2))
    assert e>=31
    m=max(F(min(min(v*p%q,-v*p%q) for v in V),q)
       for q in {a+b for a,b in combinations_with_replacement(V,2)} for p in range(1,q//2+1))
    for key in (('all',e),('DC',e)) if all(any(v%d==0 for v in V) for d in range(2,15)) else (('all',e),):
        if m<mins[key]:mins[key]=m;hist[key]=[]
        if m==mins[key]:hist[key].append(V)
    if V not in (tuple(range(1,14)),tuple(range(1,12))+(13,24)):
        mins["nonAPGW"]=min(mins["nonAPGW"],m)
    control.add(V)
print('maxheight',max(max(V) for V in control))
for k in mins:print(k,mins[k],hist[k])
# independent check all 13-sets max<=21 which reach E>=31 (~203k)
C=set()
for V in combinations(range(1,22),13):
    if gcd(*V)>1:continue
    st=set(V);e=sum(a+b in st for a,b in combinations(V,2))
    if e>=31:C.add(V)
assert C=={V for V in control if max(V)<=21}
print('literal <=21',len(C))
```
