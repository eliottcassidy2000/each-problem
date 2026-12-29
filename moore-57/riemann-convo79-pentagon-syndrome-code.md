# Pentagonal Moore coherence is an error-correcting code: exact minimum distance, low weights and Gram spectrum

Conversation 49/87, passage 79 (lines 43026–43865, bytes [1031695,1047679), SHA256 0d7fd540dda4deea01e08d24d85b6b7b89ec5ab0f9ac311de0bd769fb92d0026). Entire passage examined. Its correct pentagon-generation argument can be replaced by one literal rooted fundamental-cycle basis; redundancy of *all* pentagon checks then provides a quantitatively strong code. The conditional Schanuel/Collatz arguments in the passage are not used as unconditional theorems.

## 1. Every single root yields an integral basis

Let G be a diameter-two Moore graph of degree k>=2, girth five, n=k²+1, m=nk/2. Put q=k−1. At root o, the standard distance layers form a depth-two spanning tree: every vertex of distance two has exactly one parent neighbor of o. Every edge outside this tree joins distance-two vertices from different branches. One such edge plus the four corresponding tree edges makes a pentagon through o, and conversely each pentagon through o occurs this way. Thus the root pentagons are the literal fundamental cycles, an integral basis of the cycle lattice (orient edges and cycles; projection to non-tree edges is a signed identity). Their number is

    r=m−n+1=k q²/2.

Over every field these cycles are a basis; no arbitrary elimination or characteristic assumption. For an edge labeling in an arbitrary group (opposite orientation assigned inverse), gauge tree edges to identity by recursively choosing vertex gauge values. Each root pentagon holonomy then reads just one residual edge, up to inversion. All root pentagons are trivial iff the marking is globally gauge-trivial. In particular for binary labels the full pentagon parity map has kernel the cut space. Fixing one root is already a minimal noiseless bank of r bits; the full bank length is P=nr/5. This strengthens the transcript's generation argument to an integral, marked and noncommutative form.

## 2. The full bank has a robust distance estimate

For a binary marking let d be its minimum Hamming weight modulo cuts, and w the number of odd pentagons. At every root, gauge its tree to zero: the remaining marking has weight exactly the number of odd root pentagons. Hence each root contributes at least d, and summing gives

    5w >= n d.

Moreover each edge is contained in q² pentagons, so w<=q² d. This yields a concrete one-root decoder: evaluate the root pentagons, then choose the root with the fewest nonzero reads, giving a representative of weight <=5w/n. This is not a claim that every root minimizes Hamming weight.

The number of pentagons containing both edges e,f is:
* q if they have a common endpoint: extend the two-edge path at one end, choosing any of q next vertices; its distance-two connection back to the other end is unique.
* 1 if they are disjoint but a graph edge connects one endpoint of e to one of f. There is at most one such connecting edge by girth five. The resulting three-edge path has a unique two-edge return, again by diameter two and girth.
* 0 otherwise.

The first statement implies the q² single-edge multiplicity (choose the next edge at one fixed endpoint in q ways). For a minimal representative with d marked edges, an odd-parity indicator for a pentagon containing j marks is >=j−2 binom(j,2), because the right side is nonpositive for j>=3. Summing and using the pair overlap bound gives the additional deterministic estimate

    w >= d q²−d(d−1)q.

Both estimates apply simultaneously; neither assumes independently placed errors.

### Minimum distance, including the hypothetical degree-57 case

At k=7 or 57, q>=6. If d>=5 then w>=n>q². For d=2,3,4 the pair bound is strictly larger than q², since d q²−d(d−1)q−q²=(d−1)q(q−d)>0. Thus the exact minimum *nonzero* Hamming weight of the binary pentagon syndrome code is q²; its minimum words are exactly the syndromes of a single edge flip. This is a binary [P,r,q²] linear code. There are m distinct minimum words: no cut of size <=2 exists (proved below). A complete Petersen computation gives its same minimum 4 and exactly 15 minimum words; its entire weight enumerator is 1+15z⁴+32z⁶+15z⁸+z¹². The degree-two C5 bank is the one-bit repetition of itself.

For k=57 the first FOUR distinct nonzero weights and multiplicities are:

| weight | minimum flip type | number of codewords |
|---|---|---|
| 3136 | one edge | 92625 |
| 6160 | two incident edges | 5187000 |
| 6270 | two disjoint edges with a connecting edge | 290472000 |
| 6272 | two disjoint edges with no connecting edge | 3993990000 |

Indeed for 3<=d<=9 the pair bound is >=9072, and d>=10 gives w>=6500. For d=2 the exact pair formula gives the three listed weights. Distinct pairs have distinct syndromes, because their symmetric difference of size at most four cannot be a nonzero cut. To see this, the adjacency identity A²+A=(k−1)I+J gives nontrivial eigenvalues (−1±sqrt(4k−3))/2. At k=7,57 these are 2,−3 and 7,−8 respectively. For every nontrivial subset S the cut has size at least (k−lambda_second)|S|(n−|S|)/n by applying the spectral Laplacian lower bound to the centered indicator of S. This is >4 even at k=7, so the low flip sets above are minimal and distinct. The pair counts are n binom(k,2), m q² (choose the unique connecting edge and one additional edge at each end), and binom(m,2) minus those two counts.

At degree 57 this gives a hypothetical [58,094,400;89,376;3,136] binary code: it can correct any 1567 arbitrary corrupted pentagon check bits by nearest-codeword decoding, and detect up to 3135. These are redundancy and coding statements, not an efficient decoding complexity claim or an existence theorem for the graph. A single root basis by contrast carries only r bits with no redundancy. This is the pentagonal analogue of a noisy square-plaquette bank, with a degree-dependent rather than constant distance.

## 3. The actual unsigned incidence has a forced Gram spectrum

Let L be the unsigned pentagon-by-edge incidence matrix, C the unsigned vertex-by-edge incidence matrix, A the adjacency. The same named pair overlaps prove, entry by entry,

    L^T L = (q²−2q+2) I_m + C^T (A+(q−2) I_n) C.

At the diagonal, C^T A C reads two and C^T C reads two. At incident edges the two terms read two and one, respectively. At disjoint edges C^T A C counts the linking edge and C^T C is zero. These are exact counts before diagonalization.

The graph is nonbipartite and connected, so C has full row rank: C^T x=0 requires opposite endpoint values on every edge, and an odd cycle forces all zero. Also C C^T=kI+A. Thus on ker C the Gram eigenvalue is alpha=q²−2q+2 with multiplicity m−n, and on C^T times an A-eigenvector with eigenvalue lambda the Gram eigenvalue is

    alpha+(lambda+q−2)(k+lambda).

The A multiplicities follow from trace zero and n: at Petersen 3 once, 1 five, −2 four; at Hoffman–Singleton 7 once, 2 twenty-eight, −3 twenty-one; conditionally at degree57 57 once, 7 with 1729 and −8 with 1520. Therefore the exact unsigned spectra are

| degree | eigenvalues with multiplicity |
|---|---|
| 3 | 0^4, 2^5, 6^5, 20^1 |
| 7 | 26^125, 30^21, 80^28, 180^1 |
| 57 | 3026^89375, 5280^1520, 6930^1729, 15680^1 |

In particular in degrees 7 and 57 every real edge label is recoverable from the *unsigned* sums of all pentagons, whereas binary parity has the entire cut kernel of dimension n−1. The oriented signed integral cycles have that cut kernel over every field. Unsigned real incidence, signed circulation, and binary parity are three distinct reads; equality of the underlying pentagon family does not identify them.

## 4. Replay of the known rungs

```python
import numpy as np
from itertools import combinations
from collections import Counter
def petersen():
    X=list(combinations(range(5),2))
    return [[int(not(set(a)&set(b))) for b in X] for a in X]
def hs():
    X=[(t,i,j) for t in (0,1) for i in range(5) for j in range(5)]
    def adj(x,y):
        t,i,j=x; u,k,l=y
        if t==u: return i==k and (j-l)%5 in ({1,4} if t==0 else {2,3})
        if t==1:return adj(y,x)
        return (j+i*k-l)%5==0
    return [[int(adj(a,b)) for b in X] for a in X]
for GA in (petersen(),hs()):
    A=np.array(GA,dtype='int64'); n=len(A); k=int(A[0].sum()); q=k-1
    E=[(i,j) for i in range(n) for j in range(i+1,n) if A[i,j]]
    idx={e:i for i,e in enumerate(E)}
    def e(u,v):return idx[tuple(sorted((u,v)))]
    P=set()
    for o in range(n):
        pa={v:u for u in np.flatnonzero(A[o]) for v in np.flatnonzero(A[u]) if v!=o}
        for u,v in E:
            if u in pa and v in pa:
                P.add(tuple(sorted([e(o,pa[u]),e(pa[u],u),e(u,v),e(v,pa[v]),e(pa[v],o)])))
    assert len(P)==n*k*q*q//10
    C=np.zeros((n,len(E)),dtype='int64'); L=np.zeros((len(P),len(E)),dtype='int64')
    for j,(u,v) in enumerate(E): C[u,j]=C[v,j]=1
    for i,p in enumerate(P): L[i,list(p)]=1
    G=L.T@L
    assert np.array_equal(G,(q*q-2*q+2)*np.eye(len(E),dtype='int64')
                          +C.T@(A+(q-2)*np.eye(n,dtype='int64'))@C)
    I=[sum(1<<i for i,p in enumerate(P) if j in p) for j in range(len(E))]
    assert set(x.bit_count() for x in I)=={q*q}
    if k==3:
        pa={v:u for u in np.flatnonzero(A[0]) for v in np.flatnonzero(A[u]) if v!=0}
        X=[I[i] for i,(u,v) in enumerate(E) if u in pa and v in pa]
        words=[0]
        for a in X: words += [b^a for b in words]
        assert Counter(x.bit_count() for x in words)=={0:1,4:15,6:32,8:15,12:1}
```

The exact Gram identity, all named pair overlaps (105+15,225) and the Petersen 64-word code were independently replayed. No degree-57 physical graph is assumed to have been constructed.

## 5. Three archive lenses and peer

- [Signed seam Smith rank](https://github.com/eliottcassidy2000/math/commit/9ee5fc27a8c9aebfdaad09a2d17977c1333cc4e7) obtains integer rank from actual pins. Here the rooted fundamental cycles are the literal unimodular detector, and the unsigned Gram has a different rank.
- [Quartic distance at fixed flip budget](https://github.com/eliottcassidy2000/math/commit/aed233ba983ed92bb69080fa57d51c3cef50fe0e) expands parity of a physical four-cycle. The pentagon calculation extends its single/pair count mechanism, and the root-gauge bound handles large flip sets rather than trusting sparse extrapolation.
- [Independent-index deletion protection](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) uses a fixed detector on physical surviving choices. Here *every* root yields a full basis, so redundancy has a uniform exact consequence.
- The peer's [noisy plaquette limit](https://github.com/eliottcassidy2000/each-problem/commit/051af6aea05cd38d72c89e93cffd18e0ecea2155) has distance governed by four physical plaquettes. Here every edge belongs to q² checks, and the other checks cannot conspire to form a lower-weight nonzero syndrome at degree seven or fifty-seven.

Next: Does there exist a far smaller deterministic subset of pentagonal checks retaining minimum distance of order q² (or uniformly robust error correction under a degree-dependent read budget)? Can the exact unsigned Gram and binary low weights rule out one of the remaining primitive degree-56 holonomy candidates? These are open extensions. The Moore-57 existence problem, Collatz and Chan–Pak remain open.
