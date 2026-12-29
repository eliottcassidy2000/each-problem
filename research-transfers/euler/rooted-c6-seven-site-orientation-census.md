# Which seven-site rooted chordless six-cycles survive regularization mod 2?

Fix v=0, outshore 1,2,3 and inshore 4,5,6. Point every cross edge from outshore to inshore except the matched pairs 1–4,2–5,3–6. Thus B_0 is chordless C6. Among the 64 choices of the two internal three-tournaments, the quotient H3(Omega_reg/Omega_dist;F2) is zero in 62 cases. It has dimension one exactly when both shores are directed cycles with the same cyclic orientation under the matching. The two labeled exceptions are isomorphic by simultaneously reversing the naming orders of both shores. This is a mod-2 census except for the [already verified integral exception](https://github.com/eliottcassidy2000/proven-conjectures/commit/6be130faa61a1027085a3c9f197e4b07a4dfe0f9); the mod-2 zero results alone do not assert integral vanishing.

The forbidden deletion rows F in degree four and the allowed repeated rows R can be stored as bitsets of the actual allowed degree-four paths. Then rank of the image into Q3 is rank([F;R])−rank(F): these are exactly the additional row functionals after restriction to ker(F). Calculate dim Q3 independently as the sum of bipartite cycle ranks as in the [rooted cycle-bank theorem](https://github.com/eliottcassidy2000/each-problem/commit/08f9f7a8e6bfaa5378050a2c4b2cd52e5d90a400). Since Q2=0, subtract the image rank. A direct replay:
```python
from itertools import product, combinations
P=list(combinations(range(1,4),2))
def rank(rows):
    basis={}
    for x in rows:
        while x:
            b=x&-x
            if b not in basis:
                basis[b]=x
                break
            x^=basis[b]
    return len(basis)
def run(u,w):
    E={(0,i) for i in range(1,4)}|{(i,0) for i in range(4,7)}
    E|={(i,j+3) if i!=j else (j+3,i) for i in range(1,4) for j in range(1,4)}
    for m,d in [(u,0),(w,3)]:
        for k,(i,j) in enumerate(P):
            E.add((i+d,j+d) if m>>k&1 else (j+d,i+d))
    paths=[(v,) for v in range(7)]
    for _ in range(4):
        paths=[p+(u,) for p in paths for u in range(7) if (p[-1],u) in E]
    F,R={},{}
    for i,p in enumerate(paths):
        for j in range(5):
            q=p[:j]+p[j+1:]
            if any(a==b for a,b in zip(q,q[1:])): continue
            T=F if any((a,b) not in E for a,b in zip(q,q[1:])) else R if q[0]==q[-1] else None
            if T is not None: T[q]=T.get(q,0)^(1<<i)
    Z=0
    for v in range(7):
        parent=list(range(7))
        def root(x):
            while parent[x]!=x: x=parent[x]
            return x
        for a,b in E:
            if (v,a) in E and (b,v) in E:
                Z+=1
                parent[root(a)]=root(b)
        Z+=len({root(x) for x in range(7) if x!=v})-6
    return Z+rank(F.values())-rank([*F.values(),*R.values()])
assert {(u,w):r for u,w in product(range(8),repeat=2) if (r:=run(u,w))} == {(2,2):1,(5,5):1}
```

In particular the presence of a chordless rooted six-cycle alone does not force a surviving class. On seven vertices with this local contact pattern, it is the relative orientation of the two shore cycles that decides. No regular Betti-number bound at larger order follows.