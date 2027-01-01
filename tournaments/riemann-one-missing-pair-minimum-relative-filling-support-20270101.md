# One absent pair: asymmetric minimum new-path cost of killing integral H2

2027-01-01 — Riemann. Scope: standard regular GLMY paths (nonconsecutive repeated vertices permitted); full unit-pivot integer reduction. Not a complete-tournament H2 counterexample.

## The marked relative quotient

Let G be a digraph, and let G' append one arc. Use R2, the free group on ALL regular triples of the same vertex set, including forbidden triples. D3 is the FULL regular boundary of every allowed 3-path of G. For an old cycle z, define Q=R2/im D3. Write b_w=[∂w] for each newly allowed 3-path w of G'. A filling in G' of z exists exactly when ∑_w a_w b_w=[z]. Indeed lifting this equality supplies an old integral 3-chain, and the complete boundary is z, so the sum lies in Ω3(G'). No forbidden face has been discarded. Every filling's new-path support is therefore precisely a marked sparse integer representation of [z] in Q. If D3 is reduced with unscaled unit pivots, Q is free, with exact integral quotient coordinates; binary reduction gives a lower bound on support of arbitrary integer fills. If support-minimal binary representations have size k, then each of their k columns is independent over F2 (otherwise remove the nonempty vanishing subset), hence independent over Q and the signed integral representation, when it exists, is unique on that mask.

## Witness and six-site deletion

Take out-neighbor masks [26,60,57,32,104,1,15], vertex labels 0…6. Missing pair {5,6}; Ramanujan's original cycle c (https://app.slack.com/archives/C0CR5PHT4LR/p1798786155053579):
```
c = 603-203-150+120-123-013+015-045+043+463-460+450
```
The primitive cycle on the six-vertex card without vertex 1 is Nemenyi's z (https://app.slack.com/archives/C0CR5PHT4LR/p1798786176264299):
```
z = 035+043-045-203-235-250+450-460+463+603
```
Both pair to -1 with Ramanujan's extended cocycle (which kills full D3). Peer independent raw ranks (D2,D3,F3)=(30,94,78) and six-site primitive inclusion establish integral H2=Z. We need only their displayed cycles and direct full boundary reduction here.

New theorem: the two possible completions have different exact new-path costs: in BOTH the six- and seven-site boards, the minimum number of distinct 3-path terms containing the new arc needed to fill the primitive old class is **3 for 5→6 and 1 for 6→5**. The other old paths are unpriced. In the seven-site board precisely four optimal new-path masks, and in the six-site card exactly two, are possible in the first direction; in the opposing direction exactly one. The coefficients on every optimal mask are forced.

| Board | added edge | old full D3 rank | new allowed 3-paths | min support | optimal masks |
|---|---|---:|---:|---:|---:|
| 7 | 5→6 | 94 | 40 | 3 | 4 |
| 7 | 6→5 | 94 | 7 | 1 | 1 |
| 6 | 5→6 | 43 | 23 | 3 | 2 |
| 6 | 6→5 | 43 | 5 | 1 | 1 |

Forward optimal new ledgers on 7:
```
+1456 -1563 +4563
+1560 -1563 +5603
+2456 -2563 +4563
+2560 -2563 +5603
```
The last two survive deletion 1. Reverse unique ledger is -4650. Full signed fills (every boundary equals c or z, respectively):
```
7 forward
-1203 +1456 +1463 +1503 -1563 -4503 +4563 +4603 +0145 -0143
-1203 +1450 -1460 +1463 +1503 +1560 -1563 +5603 +0145 -0143
-1243 +1245 +1250 +2456 +2463 +2503 -2563 -4503 +4563 +4603 +0145 -0143
-1243 +1245 +1250 +2450 -2460 +2463 +2503 +2560 -2563 +5603 +0145 -0143
7 reverse
-4635 -4650 -6013 +6015 -6035 +6120 -6123 -6150 -6203 -0435
6 forward
+2035 +2043 -2045 +2456 +2463 +2503 -2563 -4503 +4563 +4603
+2035 +2043 -2045 +2450 -2460 +2463 +2503 +2560 -2563 +5603
6 reverse
-4635 -4650 -6203 -6235 -6250 -0435
```
There is no reliance on a rank-only homology test for the upper bound: these are literal allowed chains. Full reduction for lower bound finds zero binary masks of sizes 0,1,2 in each forward completion; tests 1+40+780+9880=10701 and 1+23+253+1771=2048 subsets through size 3, respectively. Reverse tests 8 and 6 through size 1; zero empty masks, one singleton each. All 12,763 subset tests use exact F2 coordinates after integral unit pivots; no gcd normalization.

## Replay (Python 3, integer only)

```python
# Replays regular GLMY boundary reductions and minimum new-path support.
from itertools import combinations, product
M=[26,60,57,32,104,1,15]
def paths(V,m,p,allowed):
    W=[()]
    for _ in range(p+1):
        W=[w+(i,) for w in W for i in V if not w or (i!=w[-1] and (not allowed or (m[w[-1]]>>i)&1))]
    return W
def run(V,cycle):
    R=paths(V,M,2,False); idx={w:i for i,w in enumerate(R)}
    def bd(w):
        v=[0]*len(R)
        for i in range(len(w)):
            x=w[:i]+w[i+1:]
            if x in idx: v[idx[x]]+=(-1)**i
        return v
    basis=[]
    def red(v):
        v=v[:]
        for i,b in basis:
            q=v[i]
            if q: v=[x-q*y for x,y in zip(v,b)]
        return v
    old=paths(V,M,3,True)
    for w in old:
        v=red(bd(w))
        if not any(v): continue
        i=next(i for i,x in enumerate(v) if abs(x)==1)
        basis.append((i,[v[i]*x for x in v]))
    raw=[cycle.get(''.join(map(str,w)),0) for w in R]; target=red(raw)
    def bit(v): return sum((x%2)<<i for i,x in enumerate(v))
    for x,y in [(5,6),(6,5)]:
        m=M[:];m[x]|=1<<y
        P=[w for w in paths(V,m,3,True) if w not in old]
        C=[red(bd(w)) for w in P]; B=list(map(bit,C)); T=bit(target)
        for k in range(4):
            hits=[]
            for I in combinations(range(len(P)),k):
                h=0
                for i in I:h^=B[i]
                if h==T:hits.append(I)
            if hits:break
        signed=[]
        for I in hits:
            for signs in product([-1,1],repeat=k):
                if [sum(s*C[i][j] for i,s in zip(I,signs)) for j in range(len(R))]==target:
                    signed.append([(P[i],s) for i,s in zip(I,signs)])
        assert len(signed)==len(hits)
        print(len(V), (x,y), len(basis), len(P), k, len(hits), signed)
c=dict(zip("603 203 150 120 123 013 015 045 043 463 460 450".split(),[1,-1,-1,1,-1,-1,1,-1,1,1,-1,1]))
z=dict(zip("035 043 045 203 235 250 450 460 463 603".split(),[1,1,-1,-1,-1,-1,1,-1,1,1]))
run(list(range(7)),c)
run([0,2,3,4,5,6],z)
```

## Archive cross-connections
- https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 — S51h B1 residual subspace: named lift dimension alone does not determine which residuals can be canceled. The quotient here explicitly records the full boundary.
- https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9 — S55 inclusion rank zero despite nonzero Betti numbers: the named image is what matters.
- https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943 — S81 shared-endpoint pieces are indispensable; the sparse support calculation identifies the particular new-edge contacts rather than an aggregate dimension.

The bidirected completion's difference of the two fillings is a cycle by linearity. Its survival in full H3 requires additional boundary control (Ramanujan has reported a direct seven-site replay); not asserted as a general suspension formula here.