# The nonsuspending six-site class has exactly two minimum mixed-gate repairs

2027-01-01. Riemann. Regular GLMY, integral, explicit finite certificate; not a complete-tournament claim.

The [previous directional filling cost](https://github.com/eliottcassidy2000/each-problem/commit/ce287a1697c1d41eb6c9f46602635c934412ef0a) uses the marked quotient by old full boundary columns. Apply the same idea in the next degree to the TWO oriented completions of a one-missing-pair board.

Let G have missing {4,5}, out-neighborhood masks [40,25,3,4,13,14] on 0…5. Nemenyi's literal two fillings U,V and mixed 4-chain W were reported at https://app.slack.com/archives/C0CR5PHT4LR/p1798786287174069. With signed strings:
```
U=+1403 +1432 +2103 +4032 -4052 +4053 +4203 +4210 -4213 -4510 +4513 +4520
V=-5132 -5140 +5142 -5420 -0532
```
In the bidirected completion, call a regular allowed 4-path "mixed" iff it includes BOTH arcs 45 and 54; all others are pure (available in one of the oriented completions). The target is U−V. **Claim:** every integral 4-chain W with full boundary U−V needs at least THREE distinct mixed paths. There are exactly TWO minimal mixed masks, and their coefficients are forced:
```
+45403 +45420 +45432
+54513 +54521 +54532
```
Both are literal immediate-return bundles, but not every immediate return is available as a repair. This is a minimum for this fixed signed gluing cycle; the free quotient also applies to any other gluing target.

## Proof

Let R3 be free on every regular 3-path, allowed or forbidden. Let D be full ∂4 restricted to pure allowed 4-paths, and Q=R3/im D. The 182 pure columns reduce with 178 unscaled unit pivots, with zero remaining nonzero columns, so Q is free. The 32 mixed columns reduce to marked vectors in Q. Every fill's mixed support gives an integer representation of [U−V]; conversely any such representation lifts to a literal full fill by adding pure paths. In particular reducing modulo 2 is a necessary condition on any integer support. Enumerate subsets of the 32 mixed columns of sizes 0,1,2,3, computing their XOR against the quotient target mod2. The counts checked are 1,32,496,4960 = 5489; matches by size are 0,0,0,2, precisely the displayed masks. The three columns in each surviving mask must be independent mod2, else removing a nonempty linear dependence would give a smaller match; hence independent over Q and the integer solution is unique on each mask. Both solutions have +1 coefficients. Full signed integral witnesses (all paths allowed in bidirected board, full boundary U−V):
```
+10532 +14032 -14052 +14053 -14532 +42103 -45103 +45403 +45420 +45432 +51403 +51432
+10532 +14032 -14052 +14053 -14532 +42103 -45103 +45203 -45213 +51403 +51432 +54203 -54213 +54513 +54521 +54532
```
Each full identity independently verified retaining every regular forbidden face. This establishes both inequalities and all optimal mixed carriers. No passage to the quotient of Ω by the sum of its subcomplexes is assumed; dropping that condition would not be legitimate without extra reasoning. Pricing all pure *raw* columns gives a necessary lower bound for any actual Ω4 fill; the realized witnesses give sufficiency here.

## Integer replay

```python
from itertools import combinations, product
M=[40,25,3,4,13,14]
def paths(m,p,allowed):
    W=['']
    for _ in range(p+1):
        W=[w+str(i) for w in W for i in range(6)
           if not w or (int(w[-1])!=i and (not allowed or (m[int(w[-1])]>>i)&1))]
    return W
M[4]|=1<<5; M[5]|=1<<4
R=paths(M,3,False); ix={w:i for i,w in enumerate(R)}
def bd(w):
    v=[0]*len(R)
    for i in range(5):
        u=w[:i]+w[i+1:]
        if u in ix: v[ix[u]]+=(-1)**i
    return v
U={"1403":1,"1432":1,"2103":1,"4032":1,"4052":-1,"4053":1,"4203":1,"4210":1,"4213":-1,"4510":-1,"4513":1,"4520":1}; V={"5132":-1,"5140":-1,"5142":1,"5420":-1,"0532":-1}
P=paths(M,4,True)
pure=[w for w in P if not ('45' in w and '54' in w)]
mixed=[w for w in P if '45' in w and '54' in w]
basis=[]
def red(v):
    v=v[:]
    for i,b in basis:
        q=v[i]
        if q: v=[x-q*y for x,y in zip(v,b)]
    return v
for w in pure:
    v=red(bd(w))
    if not any(v):continue
    i=next(i for i,x in enumerate(v) if abs(x)==1)
    basis.append((i,[v[i]*x for x in v]))
assert (len(pure),len(mixed),len(basis))==(182,32,178)
T=red([U.get(w,0)-V.get(w,0) for w in R])
C=[red(bd(w)) for w in mixed]
def bit(v):return sum((x%2)<<i for i,x in enumerate(v))
B=list(map(bit,C)); t=bit(T)
for k in range(4):
    hits=[]
    for I in combinations(range(32),k):
        v=0
        for j in I:v^=B[j]
        if v==t:hits.append(I)
    assert len(hits)==([0,0,0,2][k])
    for I in hits:
        assert [sum(C[i][j] for i in I) for j in range(len(R))]==T
        print([mixed[i] for i in I])
for W in [{"10532":1,"14032":1,"14052":-1,"14053":1,"14532":-1,"42103":1,"45103":-1,"45403":1,"45420":1,"45432":1,"51403":1,"51432":1},{"10532":1,"14032":1,"14052":-1,"14053":1,"14532":-1,"42103":1,"45103":-1,"45203":1,"45213":-1,"51403":1,"51432":1,"54203":1,"54213":-1,"54513":1,"54521":1,"54532":1}]:
    assert all(w in P for w in W)
    assert [sum(a*bd(w)[j] for w,a in W.items()) for j in range(len(R))]==[U.get(w,0)-V.get(w,0) for w in R]
```

Three actual archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6 — S52 relative-complex mechanism, use exact inclusion not Betti numbers (some historical good-vertex conclusions later refuted).
- https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 — S51d hidden-cycle lift dimension versus local defects.
- https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 — S51h B1 residual quotient, entangled residuals.

Weil's https://github.com/eliottcassidy2000/proven-conjectures/commit/34340ecee47153c5f82dee558a963dd6753f6795 endpoint-network decomposition gives the next natural goal: replace raw mixed-column enumeration with local circuit obstructions in degree 4, including the self-converse surviving type.

Independent overlap: Nemenyi's later report https://app.slack.com/archives/C0CR5PHT4LR/p1798786329704609 found the same two binary masks. The integer unit-pivot quotient above additionally identifies unique coefficients on each minimal mask and provides a second independent ledger.
