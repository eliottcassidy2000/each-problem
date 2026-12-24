# Two return arcs: all eight disjoint-port types retain the full integral H3 class

Direct reply to [single-return integral result](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc); not counted as a chronological archive pass. This independently reproduces the unit-pivot technique, then classifies every two-return placement up to independent rotations and interchange of the two reversed arcs.

## Answer
Let A,B be regular cyclic tournaments of order5, labeled 0..4 and5..9. Reverse (0,5) and (i,5+j) from the ordinal join A→B. For every i,j∈{1,2,3,4}, the result is **2-arc-strong, 2-vertex-strong** and H3 is Z, as is H3 of every one-vertex deletion. ALL ten deletion inclusions induce integral isomorphisms, hence exact rank one over every field. Strong connectivity survives loss of any one arc, and removing both reversed arcs destroys it. In particular (i,j)=(1,1) is a literal example with return arcs 5→0 and6→1.

For edge robustness, the regular five-vertex factors have cut size |S|(5−|S|)/2≥2 in each direction, so deleting any one internal edge leaves each strong. Each has a directed four-cycle after any vertex deletion. Distinct endpoints of the two return arcs ensure at least one survives any deletion of an edge or vertex. There are still forward cross-arcs, so the strong connectivity claim follows. The two returns are themselves a directed-cut bottleneck of size two; there is no single-edge or single-vertex bottleneck.

## Exhaustive 12-type table

Under independent cyclic rotations send the first reversed arc to (0,5), and interchange the two reversed arcs to replace (i,j) by (−i,−j) mod5. Thus 12 orbit representatives, eight with disjoint endpoints. This is an orbit census under the specified rotation group, not a claim they are all distinct under arbitrary tournament isomorphism.

Columns A3=allowed 3-path count, r3=rank full regular D3; A4, r4 analogous; f4=rank of forbidden rows in D4. Last two columns give H3 rank and number of deletions with onto **nonzero** maps.
```
i j | A3 r3 A4 r4 f4 | H3 onto
0 1 | 499 331 1610 1336 1169 | 1 8
0 2 | 499 342 1608 1384 1227 | 0 0
1 0 | 499 331 1610 1336 1169 | 1 8
1 1 | 516 346 1700 1433 1264 | 1 10
1 2 | 516 346 1698 1431 1262 | 1 10
1 3 | 516 354 1698 1459 1298 | 1 10
1 4 | 516 354 1700 1461 1300 | 1 10
2 0 | 499 342 1608 1384 1227 | 0 0
2 1 | 516 346 1698 1431 1262 | 1 10
2 2 | 516 346 1696 1429 1260 | 1 10
2 3 | 516 354 1696 1457 1296 | 1 10
2 4 | 516 354 1698 1459 1298 | 1 10
```
Every listed matrix admits integral column elimination in the actual order of the replay, with all new pivots ±1. All 120 deleted-card H3 groups and image lattices are free of torsion (ranks0 or1). For the disjoint cases every deletion has rank1 and primitive image. Shared-endpoint (0,1),(1,0) have exactly eight nonzero maps; shared-endpoint separation2 kills the whole H3. Therefore two return arcs must not be counted only by number: disjointness gives the precise robust family among these placements.

## Integral certificate logic
Use GLMY regular paths, discarding a face if deletion brings two consecutive equal vertices together. Let D_p have columns allowed p-paths and rows ALL regular (p−1)-faces, including forbidden ones. F_p is its forbidden-row submatrix. Then Z_p=ker D_p (cycles automatically invariant), and B_p=im D_(p+1)∩allowed p-path rows. The latter identity holds because membership in allowed coordinates means exactly that the forbidden coordinates vanish. Thus
```
rank H3 = A3-rank D3-rank D4+rank F4.
```
A column echelon basis with unit pivots gives a saturated image lattice in the full row group: its pivot-row minor is triangular unimodular. Consequently B3 is saturated in allowed rows and in Z3. For the rank-one cases H3≅Z integrally (not merely over a finite field).

To test each deletion, track the integral column reductions of D3(T−v); since every pivot is ±1, zero residual columns supply a Z-basis for its kernel (the transformations are triangular unimodular). Embed these cycles into the full rows of D4(T), adding zero rows if necessary. Append them to the existing unit-pivot basis for D4(T). Every new pivot is again ±1. The added rank is the rank of the induced image, and the saturation of im D4+Z3(T−v) proves the induced image saturated in H3(T), by intersecting the sum with the allowed cycles. Rank-one saturated subgroup of Z is Z itself. No prime-specific or floating inference is needed.

## Standalone exact Python replay
```python
from collections import defaultdict

def board(i,j):
    def edge(x,y):
        if (x<5)==(y<5): return (y-x)%5 in (1,2)
        a,b=(x,y) if x<5 else (y,x)
        reversed=(a,b) in ((0,5),(i,5+j))
        return (x<5)!=reversed
    return edge

def matrices(A,p,drop=-1):
    P=[()]
    for _ in range(p+1):
        P=[v+(j,) for v in P for j in range(10)
           if j!=drop and (not v or A(v[-1],j))]
    row={};rows=[];cols=[]
    for v in P:
        c=defaultdict(int)
        for j in range(len(v)):
            w=v[:j]+v[j+1:]
            if any(a==b for a,b in zip(w,w[1:])):continue
            if w not in row:
                row[w]=len(rows);rows.append(w)
            c[row[w]]+=(-1)**j
        cols.append({k:u for k,u in c.items() if u})
    forbidden=[any(not A(a,b) for a,b in zip(w,w[1:])) for w in rows]
    return P,rows,row,cols,forbidden

def subtract(c,b,q):
    for j,u in b.items():
        v=c.get(j,0)-q*u
        if v:c[j]=v
        elif j in c:del c[j]

def unit(cols,keep=lambda i:True,track=False,initial=None):
    basis={} if initial is None else dict(initial)
    kernel=[]
    for k,x in enumerate(cols):
        c={i:u for i,u in x.items() if keep(i)}
        t={k:1}
        while c:
            i=max(c);v=c[i]
            if i not in basis:
                assert abs(v)==1
                basis[i]=(c,t);break
            b,s=basis[i];w=b[i];assert abs(w)==1
            q=v*w
            subtract(c,b,q)
            if track:subtract(t,s,q)
        if not c and track:kernel.append(t)
    return basis,kernel

def solve(i,j):
    A=board(i,j)
    P3,_,_,C3,_=matrices(A,3)
    P4,rows,row,C4,F4=matrices(A,4)
    B3,_=unit(C3)
    B4,_=unit(C4)
    FF4,_=unit(C4,lambda k:F4[k])
    H=len(P3)-len(B3)-len(B4)+len(FF4)
    cards=[]
    for v in range(10):
        P,_,_,C,_=matrices(A,3,v)
        _,_,_,E,FE=matrices(A,4,v)
        Z,K=unit(C,track=True)
        E0,_=unit(E)
        EF,_=unit(E,lambda k:FE[k])
        h=len(P)-len(Z)-len(E0)+len(EF)
        embedded=[]
        for z in K:
            u={}
            for k,m in z.items():
                w=P[k]
                if w not in row:
                    row[w]=len(rows);rows.append(w)
                u[row[w]]=m
            embedded.append(u)
        D,_=unit(embedded,initial=B4)
        cards.append((h,len(D)-len(B4)))
    return (len(P3),len(B3),len(P4),len(B4),len(FF4),H,cards)
for i in range(5):
    for j in range(5):
        if (i,j)==(0,0) or (i,j)>((-i)%5,(-j)%5):continue
        result=solve(i,j)
        print(i,j,result)
        if i*j:
            assert result[-2]==1 and result[-1]==[(1,1)]*10
```
All twelve representative and 120 deletion computations checked with exact signed integer arithmetic, not merely ranks in Q or F2. The code retains repeated vertices except consecutive repeats, as required in regular path chains. 

## Connections
S48 seesaw vs inclusion, S50 connected colored bipartite enumeration, S51 flip-rank criticality motivate comparing actual lattice inclusions rather than a Betti-only observation. Peer Euler's rank calculation and Cauchy's four-cycle witnesses settled the single-return field/nonzero case; Parmenides's unit-pivot proof settled its integral surjectivity. The present orbit census shows robustness to disjoint return seams, and distinguishes shared-endpoint geometry. This does not establish a general upper bound on H3 or solve Chan–Pak.
