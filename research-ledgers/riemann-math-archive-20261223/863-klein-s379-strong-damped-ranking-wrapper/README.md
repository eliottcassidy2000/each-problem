# Transfer 863 — a strong two-port arborescence read realizes the full damped rank

Source: [Klein S379 / THM-1750](https://github.com/eliottcassidy2000/math/commit/812e8f12bc7c3f31013798c8d67d33093373a81e). Replayed the finite fingerprint and inspected the original source code, not just its output.

## 1. Correct direction, including the archived numerical check

A has A_ij=1 iff i beats j; L=diag(indegree)-A has columns summing to zero. Let a_i=det L_{-i,-i}, the out-arborescences by the directed Matrix-Tree theorem. The classical Markov-chain tree identity is L a=0 and the stationary distribution of the *reversed*, unit-rate walk is a/sum a. The archived code's numerical Q instead follows the forward arcs, then sorts the resulting stationary vector. Sorting is not a verification of a named identity. On the strong orders 3,4,5 the sorted forward and reverse rankings do happen to tie; at order 6, 26 of the 35 strong classes already split. A concrete strongly connected order-six row-mask board (bit j in row i denotes i->j) is
    (36,1,2,7,15,30).
Its out-tree vector is (32,8,2,21,63,94), and the converse's is (48,88,68,5,3,12). Their normalized multisets differ. The exact column equation L a=0 was checked on all 456 seven-site representatives, including reducible cases. This corrects the finite check without challenging the classical MCTT theorem. For a general tournament the unique source SCC carries all limiting stationary mass.

## 2. A physical strong wrapper is a damped rank observer

Define R_A(t)=t(tI+L_A)^(-1) 1 for t>0 (coordinates sum to n, the number of vertices of A). This is n times the stationary vector of the reverse walk with uniform teleportation at rate t: (L_A+tI) R_A=t 1. Its limit at t=0 is n a/sum a, and the large t expansion
    R_A(t)=1 - L_A 1/t + L_A² 1/t² - ...
retains the exact score vector and higher directed moments. It can be defined even when A is reducible.

For each positive integer k let W_k(A) be the strong tournament consisting of A, one new vertex x, and a transitive k-site block Y, with all cross arcs A->x->Y->A. Strongness is immediate by going around the three blocks; no assumption on A's internal connectivity is needed. Let b_i denote the out-tree cofactors on the expanded board. Then the **actual** individual tree counts are
    b_x = k! det(kI+L_A),
    (b_i)_{i in A} = k! adj(kI+L_A) 1,
    k b_i/b_x = R_A(k)_i.                                             (1)

Proof: remove x in the in-Laplacian. The two remaining blocks have diagonal matrices L_A+kI and L_Y+I with the off-diagonal block from Y to A only. Thus the cofactor determinant is their product. L_Y has diagonal 0,1,...,k-1 and is triangular, so det(L_Y+I)=k!. The stationary cofactor equation on rows of A is (L_A+kI)b_A=b_x 1, since all old vertices beat just the new x and no Y vertex. Solve, obtaining (1). All counts are positive and the inverse exists, because the eigenvalues of a directed Laplacian have nonnegative real part (or use strict column diagonal dominance after adding kI). This is an exact physical contextual transfer, not a proposed numerical centrality surrogate.

Summing the old rows gives sum b_A=n b_x/k. The x row gives sum b_Y=n b_x. Thus total(W_k)=b_x(1+n+n/k) and the conditional distribution on A is exactly R_A(k)/n. In particular k=1 gives two new singleton ports and recovers the ordinary uniform-teleport rank at t=1 without making a non-tournament weighted graph.

## 3. All orders of marked substitution and what this register forgets

For an arbitrary quotient tournament S on blocks A_i of sizes n_i, replace each quotient edge by its complete oriented cross block. Set d_i=sum_{j->i} n_j. Define the matrix Q with diagonal d_i and off-diagonal Q_ij=-n_i when i->j (zero otherwise). Its columns sum to zero. Let r=(tI+L)^(-1)t1 on the whole board, and let s_i=sum_{v in A_i} r_v. Then
    (tI+Q)s=t(n_i)_i,
    r_{A_i}=(s_i/n_i) R_{A_i}(t+d_i).
Indeed the equation on A_i is ((t+d_i)I+L_i)r_{A_i}=(t+sum_{j:i->j}s_j)1; summing it gives the displayed quotient equation. The denominator t+d_i is positive, so this is valid even for an isolated source.

There is a compatible determinant formula:
    det(tI+L)=det(tI+Q) product_i [det((t+d_i)I+L_i)/(t+d_i)].
Each fiber's sum-zero subspace is invariant because every L_i has column sum zero; the cross blocks annihilate it. On those spaces the restriction determinant is the quotient shown above (the complementary one-dimensional quotient contributes t+d_i). On the quotient of all those subspaces the matrix is Q. The identity is polynomial, with removable factors at t=-d_i.

For regular A, L_A 1=0, so R_A(t)=1 at every t. Conversely a single t>0 with R_A(t)=1 forces regularity. Thus the *entire* uniform-teleport rank still forgets all the distinctions among regular boards. It cannot generally dominate Hamilton count or reconstruct tournaments, even after strong wrapping when the block is the only mark supplied. The transfer formulas make this limitation explicit for arbitrary unequal sizes and heterogeneous internal boards.

The physical values in (1) give exact polynomials:
    D_A(k)=b_x/k!, degree n, monic;
    N_i(k)=b_i/k!, degree n-1, monic,
with D_A(t)=det(tI+L_A), N_i(t)=(adj(tI+L_A)1)_i. Therefore n distinct positive integer wrapper sizes k recover D_A,N_i by interpolation, taking account of their known leading coefficients. With old vertex names and the port x retained this recovers R_A(t) for every t from finitely many ordinary tournament tree measurements. This is a bounded read of a ranking, not guaranteed reconstruction of the underlying graph. A single very large integer k would also encode all integer coefficients in balanced base k (choose k>2n!2^n n^n, a crude bound on the determinant and adjugate polynomial coefficients). That trades linear many sizes for an enormous physical board and is not an efficient query claim.

## 4. The exact archived four-pair wall is crossed by just W_1

Exact replay of the original canonical class enumeration gave 456 n=7 classes and four collision pairs for the archived fingerprint (adjacency characteristic polynomial, sorted out-tree vector, H). All eight boards actually have a universal source and all stationary mass there; the root vector has thrown away all the non-source sites. Their row masks are:

    total,H            A                                  B
    1080,23 (48,1,3,7,14,30,63)         (32,33,3,7,15,28,63)
    1088,29 (20,33,2,7,14,29,63)        (8,17,3,38,13,23,63)
    1092,31 (20,1,34,7,14,27,63)        (8,33,3,38,15,21,63)
    1224,43 (20,33,34,7,14,25,63)       (24,33,3,38,14,21,63)

Every pair still matches both the full in-Laplacian characteristic polynomial and the multiset of all adjacency deletion characteristic polynomials. Every pair separates by the multiset of in-Laplacian principal-deletion characteristic polynomials, by the sorted R_A(1), and even by the joint multiset of first two Krylov coordinates ((L1)_i,(L²1)_i). Not merely a different partition count. The physical W_1 adds two vertices, and ordinary (unmarked, sorted) arborescence vectors on the resulting strong boards distinguish every pair, while even the total out-tree counts of the wrapped boards still tie in each pair: respectively 97,200; 97,500; 97,650; 105,300. Formula (1) gives the actual sorted wrapped vectors:

- 1080: (1600,2240,3120,3360,3420,5700,6480,25920,45360) vs (1800,2160,2520,3240,4320,5400,6480,25920,45360).
- 1088: (1570,2330,2920,3330,3580,5770,6500,26000,45500) vs (1770,2130,2380,3630,4120,5470,6500,26000,45500).
- 1092: (1512,2562,2768,3338,3532,5818,6510,26040,45570) vs (1712,2132,2438,3762,3968,5518,6510,26040,45570).
- 1224: (2810,2860,2870,3890,4160,4470,7020,28080,49140) vs (2590,2860,3070,4160,4170,4210,7020,28080,49140).

Thus the observed seven-site residue has a specific structural explanation and an exact strong two-port repair. The separate regularity obstruction above prevents promotion to a general reconstruction theorem.

## Archive and peer connections

- [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) makes H stay constant while changing order. It can concentrate every arborescence at the added source. The strong wrapper instead transfers a resolvent row.
- [Score correction and cycle packing](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) distinguishes the leading score read from later Hamilton terms. Here even a second named Krylov coordinate separates the finite archive wall.
- [Marked DRT Smith boundary](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) separates the integral boundary register from the spectrum; our polynomial resolvent adds an actual rooted count read.
- Peer [individual contextual padding clocks](https://github.com/eliottcassidy2000/each-problem/commit/a65f6aa013c880b54576570472156ce48e80feb9) proves that actual context measurements transfer to integrally weighted evaluations rather than a scalar universal clock. The present two-port construction realizes marked evaluations in genuine strong tournaments, for another polynomial invariant.

Exact checks: all 456 source-generated classes, all 8 wall boards, comparison with forward/converse ranking on all classes through order 6, and 60 direct cofactor wrapper identities for n<=5,k<=3. No assertion that uniform-teleport ranking solves Chan–Pak or even determines H in general. Request independent proof review prior to scoped theorem intake.

## Replay (class enumeration from Klein S379; new invariant and wrapper tests)

```python
#!/usr/bin/env python3
"""
klein-2026-07-20-S379 -- THE PER-ROOT ARBORESCENCE VECTOR is the stationary distribution of the
tournament random walk (Markov-Chain-Tree Theorem), a poly-time RANKING; does it crack the n=7
residue that spec(A) + Sum a + H cannot (THM-1580)?

Owner: "work another cutting edge math session, think arborescences."

Extends THM-1460 (arborescences = determinantal relaxation of H) and THM-1580 (poly-time Sum a
outseparates #P-hard H 14x; residue = 2 groups at n=7). Sum a is a SUM; the VECTOR {a_r} is
finer, and by the Markov-Chain-Tree Theorem a_r is proportional to the stationary weight of
vertex r -- a poly-time tournament ranking. New invariants tested:
  - {a_r} sorted multiset (per-root arborescence vector);
  - charpoly(L_in) of the directed in-Laplacian (poly-time, finer than Sum a);
against the wall (spec(A), Sum a, H).
"""
import itertools
from fractions import Fraction as Fr

def pairs_of(n): return [(i, j) for i in range(n) for j in range(i + 1, n)]
def relabel(om, perm, n):
    new = [0]*n
    for v in range(n):
        mv, t = om[v], 0
        while mv:
            b = mv & -mv; w = b.bit_length()-1; mv ^= b; t |= 1 << perm[w]
        new[perm[v]] = t
    return tuple(new)
def word(om, n):
    w = 0
    for v in range(n): w = (w << n) | om[v]
    return w
def refine(om, n):
    colour = [bin(om[v]).count("1") for v in range(n)]
    while True:
        sig = []
        for v in range(n):
            cnt = {}; mv = om[v]
            while mv:
                b = mv & -mv; w = b.bit_length()-1; mv ^= b; cnt[colour[w]] = cnt.get(colour[w],0)+1
            sig.append((colour[v], tuple(sorted(cnt.items()))))
        order = sorted(set(sig)); newc = [order.index(sig[v]) for v in range(n)]
        if newc == colour: break
        colour = newc
    cells = {}
    for v in range(n): cells.setdefault(colour[v], []).append(v)
    return [tuple(cells[k]) for k in sorted(cells)]
def canon(om, n):
    cells = refine(om, n); base = []; pos = 0
    for c in cells: base.append((c, pos)); pos += len(c)
    best = None
    for choice in itertools.product(*[itertools.permutations(c) for (c,_) in base]):
        perm = [0]*n
        for (blk,(c,start)) in zip(choice, base):
            for k,v in enumerate(blk): perm[v] = start+k
        w = word(relabel(om, perm, n), n)
        if best is None or w < best: best = w
    return best
def classes(n):
    P = pairs_of(n); om0 = tuple(sum(1<<j for j in range(i)) for i in range(n))
    seen = {canon(om0,n): om0}; fr = [om0]
    while fr:
        nx = []
        for om in fr:
            for (i,j) in P:
                nm = list(om)
                if om[i]>>j&1: nm[i]&=~(1<<j); nm[j]|=1<<i
                else: nm[j]&=~(1<<i); nm[i]|=1<<j
                nm = tuple(nm); cc = canon(nm,n)
                if cc not in seen: seen[cc]=nm; nx.append(nm)
        fr = nx
    return seen
def detf(M):
    M = [row[:] for row in M]; n = len(M); d = Fr(1)
    for c in range(n):
        p = next((r for r in range(c,n) if M[r][c]!=0), None)
        if p is None: return Fr(0)
        if p!=c: M[c],M[p]=M[p],M[c]; d=-d
        d*=M[c][c]; inv=1/M[c][c]
        for r in range(c+1,n):
            f=M[r][c]*inv
            for k in range(c,n): M[r][k]-=f*M[c][k]
    return d
def Lin(om, n):
    L=[[Fr(0)]*n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            if i!=j and (om[i]>>j&1): L[j][j]+=1; L[i][j]-=1
    return L
def arb_vector(om, n):
    L = Lin(om, n); out=[]
    for r in range(n):
        idx=[i for i in range(n) if i!=r]
        out.append(int(detf([[L[i][j] for j in idx] for i in idx])))
    return out
def charpoly_int(M, n):
    """Faddeev-LeVerrier, integer char poly of n x n rational matrix"""
    A=[[M[i][j] for j in range(n)] for i in range(n)]
    Mk=[[Fr(1 if i==j else 0) for j in range(n)] for i in range(n)]; cs=[Fr(1)]
    for k in range(1,n+1):
        AM=[[sum(A[i][l]*Mk[l][j] for l in range(n)) for j in range(n)] for i in range(n)]
        c=Fr(-sum(AM[i][i] for i in range(n)),k)
        cs.append(c)
        Mk=[[AM[i][j]+(c if i==j else 0) for j in range(n)] for i in range(n)]
    return tuple(cs)
def charA(om, n):
    A=[[Fr(1 if (om[i]>>j&1) else 0) for j in range(n)] for i in range(n)]
    return charpoly_int(A, n)
def charLin(om, n):
    return charpoly_int(Lin(om,n), n)
def hp(om, n):
    c=0
    def go(l,u,d):
        nonlocal c
        if d==n: c+=1; return
        mv=om[l]&~u
        while mv:
            b=mv&-mv; w=b.bit_length()-1; mv^=b; go(w,u|(1<<w),d+1)
    for s in range(n): go(s,1<<s,1)
    return c



from collections import defaultdict
import sympy as s
from functools import lru_cache
t=s.symbols('t')
# exact stationary identity, compare forward vs reverse sorted weights
def invariants(o,n):
 L=Lin(o,n)
 a=arb_vector(o,n)
 assert all(sum(L[i][j]*a[j] for j in range(n))==0 for i in range(n))
 return charA(o,n),tuple(sorted(a)),hp(o,n)
D=defaultdict(list)
for o in classes(7).values():D[invariants(o,7)].append(o)
print('pairs',sum(len(v)*(len(v)-1)//2 for v in D.values()),'classes',sum(map(len,D.values())),flush=True)
def profiles(o):
 n=len(o);L=s.Matrix(Lin(o,n));A=s.Matrix([[int(o[i]>>j&1) for j in range(n)] for i in range(n)])
 def cp(M):return tuple(M.charpoly(t).all_coeffs())
 l=cp(L)
 dr=tuple(sorted(cp(L.minor_submatrix(i,i)) for i in range(n)))
 ad=tuple(sorted(cp(A.minor_submatrix(i,i)) for i in range(n)))
 rhs=s.ones(n,1)
 # exact values of unnormalized uniform teleport t*(tI+L)^-1 ones at t=1,2
 p=tuple(sorted(tuple((k*(k*s.eye(n)+L).inv()*rhs)[i] for k in [1,2]) for i in range(n)))
 return l,dr,ad,p,tuple(sorted(int(o[i]).bit_count() for i in range(n)))
for k,v in D.items():
 if len(v)>1:
  print('collision',sum(k[1]),k[2],v,'tests', [len(set(p[i] for p in map(profiles,v))) for i in range(5)],flush=True)

```
