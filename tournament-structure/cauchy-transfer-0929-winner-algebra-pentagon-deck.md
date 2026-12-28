# Transfer 929: a literal nonassociative winner algebra and exact pentagon deck

Historical [S18i](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03) proposes that non-associativity explains exceptional tournament obstructions. Ordinary composition of binary relations is always associative, including intransitive relations, so that proposal does not apply to relation composition. But there is an exact conservative winner operation: x*y is the winner of the two-site arc, with x*x=x.

## Ternary associator
This commutative idempotent operation is associative iff the tournament is transitive. In fact for an ordered triple of distinct vertices the two bracketings disagree iff the unordered triple is cyclic, and triples containing repetitions always agree. This follows immediately by examining a total-order triple and a directed triangle (e.g. a beats b beats c beats a gives different endpoint winners). Hence on independent uniform inputs the failure probability is
```
6c3/n³ = (n²−1)/(4n²) − 3||s||²/(4n³),
```
where s is the centered score vector and c3=n(n²−1)/24−||s||²/8, by score-triangle counting. Thus score regularity maximizes this specific associator defect, not necessarily H. The least number of arc flips making the winner algebra associative is precisely the usual minimum feedback-arc-set size of the tournament, since both target sets are the transitive orientations.

## Literal Mac Lane pentagon
For four distinct inputs a,b,c,d, label the five bracketings in their pentagon order:
```
((ab)c)d, (a(bc))d, a((bc)d), a(b(cd)), (ab)(cd).
```
Record the number u of distinct winner labels among the five and the number k of pentagon edges whose labels differ. There are four isomorphism types of four-vertex tournament. For each type over its 24 possible input orders the exact table is:
|sorted scores|number of orders by (u,k)|
|---|---|
|(0,1,2,3), transitive|24 at (1,0)|
|(1,1,1,3), universal winner over triangle|24 at (1,0)|
|(0,2,2,2), triangle above universal loser|24 at (2,2)|
|(1,1,2,2), strong four-cycle type|16 at (2,2), 8 at (3,3)|

Here 'universal winner' really erases the entire pentagon observation: every bracketing evaluates to that site even though the induced triangle is nonassociative. The table does not invoke an octonionic associator or a Lie-algebra identity; its pentagon is the actual rebracketing graph.

Let S_4,L_4,U_4,T_4 denote the numbers of four-subsets of the strong, universal-loser, universal-winner, and transitive types. Let P count all ordered distinct quadruples whose five outputs are nonconstant, and Q those with three distinct outputs. Then
```
S_4=Q/8,
L_4=P/24−S_4,
U_4=(n−3)c3−L_4−2S_4,
T_4=binom(n,4)−S_4−L_4−U_4.
```
Thus two pentagon aggregates plus the ternary associator defect recover the entire unlabeled four-deck. Ternary associators alone miss higher contact; even the complete four-deck first fails to determine H at n=5: upper-triangular masks 40 and 41 both have (T_4,U_4,L_4,S_4)=(0,1,1,3), with H=15 and 13. They also collide in the two separate score/triangle marginals from the [paired vertex register](https://github.com/eliottcassidy2000/each-problem/commit/9ed6bd1a72c4bdc39f0944e8bab53c0e8d71e9f4); that register repairs this particular collision. Thus the literal associative/pentagon analogy has a precise information boundary rather than an exceptional Lie label.

If all leaf orderings and bracketings are permitted for an induced subtournament, the set of possible winners is exactly its first (dominating) SCC. Any bracketing propagates the first-SCC label whenever one is available because those vertices dominate every later SCC. Conversely choose a Hamilton path starting at any specified site of the first SCC (a Hamilton cycle within a nontrivial strong component permits this), then append paths of later components. Right-associated evaluation yields the chosen starting site. This proves a simple set-valued associativity repair without asserting every fixed input order has all these possible winners.

## Replay
```python
from itertools import combinations,permutations
from collections import Counter
def A(n,m):
    a=[[0]*n for _ in range(n)]
    for q,(i,j) in enumerate(combinations(range(n),2)):
        if not m>>q&1:i,j=j,i
        a[i][j]=1
    return a
def pent(a,p):
    w=lambda x,y:x if x==y or a[x][y] else y
    b,c,d,e=p
    v=[w(w(w(b,c),d),e),w(w(b,w(c,d)),e),w(b,w(w(c,d),e)),
       w(b,w(c,w(d,e))),w(w(b,c),w(d,e))]
    return len(set(v)),sum(v[i]!=v[(i+1)%5] for i in range(5))
rows={}
for m in range(64):
    a=A(4,m); s=tuple(sorted(map(sum,a)))
    h=Counter(pent(a,p) for p in permutations(range(4)))
    if s in rows: assert h==rows[s]
    rows[s]=h
assert rows[(0,1,2,3)]==rows[(1,1,1,3)]=={(1,0):24}
assert rows[(0,2,2,2)]=={(2,2):24}
assert rows[(1,1,2,2)]=={(2,2):16,(3,3):8}
def deck(a):
    types=[(0,1,2,3),(1,1,1,3),(0,2,2,2),(1,1,2,2)]
    h=Counter(tuple(sorted(sum(a[u][v] for v in S) for u in S))
              for S in combinations(range(len(a)),4))
    return [h[t] for t in types]
def H(a):
    return sum(all(a[u][v] for u,v in zip(p,p[1:])) for p in permutations(range(len(a))))
assert deck(A(5,40))==deck(A(5,41))==[0,1,1,3]
assert [H(A(5,m)) for m in (40,41)]==[15,13]
```
Additionally the four-deck collision test was independently enumerated over all masks at n=4,5,6; first failing order 5. This turns the non-associativity reflection into exact binary operations and observation limits, rather than claiming a classification of exceptional Lie symmetries or a solution of Chan-Pak.
