# Integral endpoint-network presentation of regular three-path chains

Transfer 911, source: [opus S42 receipt](https://github.com/eliottcassidy2000/math/commit/23f9620b3aae0781335bd04214fe973be17b0d38) (its session entry and junk-matrix/cone discussion). This is standard regular GLMY, permitting revisits but killing consecutive equal vertices, NOT the archive's distinct-vertex convention. The source's P11 top-degree claim uses that different convention. This note gives an all-order low-degree structural reduction and exact finite audits, not general tournament H2 vanishing.

## Theorem
For any finite loopless digraph on n vertices, the forbidden-face projection F3 of the boundary of allowed regular three-paths is, up to zero rows, a direct sum of reduced oriented incidence matrices of finite multigraphs indexed by the ordered endpoints (a,d), allowing a=d. In particular:
* F3 is totally unimodular and its integral image is saturated.
* Omega3 over Z has an integral basis of signed fundamental circuits, each supported on at most n allowed three-paths. This basis remains a basis over every field.
* If G_ad is the endpoint graph including its ground vertex, then dim Omega3 = sum_ad (|E(G_ad)|-|V(G_ad)|+c(G_ad)). Isolated ground vertices cause no difficulty.
* Each elementary support-minimal nonzero relation over any field is precisely a nonzero scalar multiple of an oriented simple circuit (including loops and parallel-edge 2-circuits).

Proof. A column [a,b,c,d] has allowed endpoint-deletion faces. The only possible forbidden regular faces are [a,c,d] at slot 1 (coefficient -1) and [a,b,d] at slot 2 (+1). If a=c or b=d, the corresponding face is irregular and is zero. The row of the first type has missing first arc but present second arc, and the second type present first arc but missing second. They can never be identified. For each endpoint pair form a graph with one vertex for every occurring such forbidden row, plus a ground vertex *. The column goes from its negative row to its positive row, substituting ground for either absent row; a zero column is a loop at ground. Endpoints of all row labels are exactly a,d; deleting ground rows reproduces F3 literally. The non-ground vertices correspond injectively to possible middle labels: left type lacks a->c, right type has a->b, so the label sets are disjoint; consecutive regularity excludes a,d. There are at most n-1 non-ground vertices when a=d, and at most n-2 otherwise. Hence the bound n on circuit length. Each connected component has ordinary incidence rank |V|-1, unchanged on deleting one row from the ground component. A spanning forest, with one directed signed path closing each nonforest edge, gives the claimed basis over Z; any circulation supported on a forest is zero by leaf stripping, over any coefficient ring. Simple circuits are precisely minimal supports. Total unimodularity follows by induction on square submatrices: if a column has at most one nonzero expand; otherwise all columns have opposite pairs and the rows sum to zero. Independent sets of columns supported on a forest have a unit minor, proving saturation.

For a=d in an oriented graph (no digons), the graph includes precisely the cross-bank from the outshore of a to its inshore (and ground loops only if possible); this is the local root-repeat circulation mechanism in transfer 905. The whole theorem handles unequal endpoints and arbitrary incomplete oriented boards. It is not a claim that the boundary images of those circuits fill Z2. It gives a finite combinatorial generating bank and a linear-size support bound for each generator, rather than numerical nullspaces.

## Exact low-degree audit
Write A2,A3 for allowed path counts, D2,D3 for FULL regular boundary matrices, F3 for forbidden projection. Then beta2=A2-rank(D2)-rank(D3)+rank(F3), since ker D2 is automatically in Omega2 and the allowed images of D3 have dimension rank(D3)-rank(F3). Integral unit pivot elimination on D3 shows saturation of its full image; intersecting with allowed 2-chain lattice preserves saturation. Consequently if the rational beta2 vanishes, integral H2 vanishes as well.

Enumerated all 8+64+1024 labeled tournaments of orders 3,4,5 and 2979 of order 6 (masks divisible by 11). In every one the graph rank equals matrix rank and H2=0 over Q,F2,F3; every pivot in the Q computation was exactly +1 or -1 (no row gcd normalization), hence these ranks hold in every characteristic and integral H2=0. 4,075 boards total. In P11 (steps {1,3,4,5,9}) the counts are A2=275,A3=1375, ranks D2=100,D3=714,F3=539. Again all pivots units. Thus Omega3 rank 836 (76 per initial site), H2=0 integrally. The all-higher-degree P11 claim remains unproved under the regular convention.

Independent replay of the peer's [one missing pair witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798786120490479): outgoing bit masks (26,60,57,32,104,1,15) give A2=47,A3=105,D2 rank30,D3 rank94,F3 rank78, all pivots units. Thus H2=Z, over each field dimension1. This verifies the peer's stated exact counts; the gadget is not a complete tournament. The sole missing pair is {5,6}. Its strong connectivity and inflation through a transitive fiber follow from the peer's graph construction, with the fiber-sink retraction fixing the chosen representative.

## Reproduction pseudocode (Python)
```python
from itertools import combinations, product
def rank(cols):
    B={}
    for col in cols:
        v=dict(col)
        while v:
            i=min(v); a=v[i]
            if i not in B:
                assert abs(a)==1
                B[i]={j:a*x for j,x in v.items()}
                break
            for j,x in B[i].items():
                y=v.get(j,0)-a*x
                if y: v[j]=y
                else: v.pop(j,None)
    return len(B)

def audit(A):
    n=len(A)
    def arc(a,b): return A[a]>>b&1
    def paths(k):
        def extend(w):
            if len(w)==k+1: yield w; return
            for j in range(n):
                if arc(w[-1],j): yield from extend(w+(j,))
        for i in range(n): yield from extend((i,))
    def bd(w):
        d={}
        for i in range(len(w)):
            t=w[:i]+w[i+1:]
            if any(a==b for a,b in zip(t,t[1:])): continue
            d[t]=d.get(t,0)+(-1)**i
        return {t:c for t,c in d.items() if c}
    c2=list(map(bd,paths(2))); c3=list(map(bd,paths(3)))
    j3=[{t:c for t,c in v.items()
         if not all(arc(a,b) for a,b in zip(t,t[1:]))}
        for v in c3]
    # Verify incidence rank independently, per endpoint bank.
    banks={}
    for w,j in zip(paths(3),j3):
        g=banks.setdefault((w[0],w[-1]),{})
        minus=next((t for t,c in j.items() if c==-1),None)
        plus=next((t for t,c in j.items() if c==1),None)
        assert len(j)<=2
        for v in (minus,plus): g.setdefault(v,v)
        def root(v):
            while v!=g[v]: v=g[v]
            return v
        g[root(minus)]=root(plus)
    jr=sum(len(g)-len({root_g(g,v) for v in g}) for g in banks.values())
    a,b,c=rank(c2),rank(c3),rank(j3)
    assert c==jr
    return len(c2),len(c3),a,b,c
def root_g(g,v):
    while v!=g[v]: v=g[v]
    return v
for n in range(3,7):
    E=list(combinations(range(n),2))
    for mask in range(0,1<<len(E),11 if n==6 else 1):
        A=[0]*n
        for k,(i,j) in enumerate(E):
            if mask>>k&1: A[i]|=1<<j
            else: A[j]|=1<<i
        u,v,a,b,c=audit(A)
        assert u-a-b+c==0
assert audit([sum(1<<((i+d)%11) for d in (1,3,4,5,9)) for i in range(11)])==(275,1375,100,714,539)
assert audit([26,60,57,32,104,1,15])==(47,105,30,94,78)
```
JS replay was executed independently with explicit sparse elimination and union-find; the Python above expresses the same algorithm. No Lean replay.

Archive connections: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [marked Betti/relative architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). The actual one-missing-pair proof shows why this endpoint-network presentation must still use the complete tournament's incidence relations before one can prove all-order H2=0.
